import { appendFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";

/* The contact envelope. Each note is pushed to Arun's phone through ntfy and, when
   CONTACT_INBOX is set, appended to a JSONL file. Both are configured by environment:

     CONTACT_NTFY_TOPIC   ntfy topic (a long random string); unset: no push
     CONTACT_NTFY_SERVER  default https://ntfy.sh
     CONTACT_NTFY_TOKEN   access token, for a protected topic
     CONTACT_INBOX        path of a JSONL file to append each note to

   With neither set the route answers 503 and the page offers the email address instead.
   Spam checks: a hidden field people never fill, a minimum time on the page, length
   limits, and a per-address rate limit. */

export const dynamic = "force-dynamic";

const LIMIT = { name: 120, email: 200, message: 4000, about: 4 };
const MIN_MS = 2500; // a person takes longer than this to fill the form
const WINDOW_MS = 10 * 60 * 1000;
const PER_WINDOW = 5;
const hits = new Map<string, number[]>();

type Note = { name: string; email: string; about: string[]; message: string; website: string; t: number };

function clientIp(req: Request) {
  return req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
}

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > WINDOW_MS) hits.delete(k);
  return recent.length > PER_WINDOW;
}

async function readNote(req: Request): Promise<Note> {
  const type = req.headers.get("content-type") || "";
  if (type.includes("application/json")) {
    const j = await req.json();
    return {
      name: String(j.name ?? ""),
      email: String(j.email ?? ""),
      about: Array.isArray(j.about) ? j.about.map(String) : [],
      message: String(j.message ?? ""),
      website: String(j.website ?? ""),
      t: Number(j.t) || 0,
    };
  }
  const f = await req.formData();
  return {
    name: String(f.get("n") ?? ""),
    email: String(f.get("e") ?? ""),
    about: f.getAll("f").map(String),
    message: String(f.get("m") ?? ""),
    website: String(f.get("website") ?? ""),
    t: Number(f.get("t")) || 0,
  };
}

const ABOUT = new Set(["An engineering role", "A photo shoot", "A video", "Hello"]);
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;

function check(n: Note): string | null {
  const name = n.name.trim(),
    email = n.email.trim();
  if (!name || name.length > LIMIT.name) return "name";
  if (!EMAIL.test(email) || email.length > LIMIT.email) return "email";
  if (n.message.length > LIMIT.message) return "message";
  if (n.about.length > LIMIT.about || n.about.some((a) => !ABOUT.has(a))) return "about";
  return null;
}

/* header values must be ASCII; ntfy decodes RFC 2047 */
const rfc2047 = (s: string) => (/^[\x20-\x7e]*$/.test(s) ? s : `=?UTF-8?B?${Buffer.from(s).toString("base64")}?=`);

async function push(n: Note) {
  const topic = process.env.CONTACT_NTFY_TOPIC;
  if (!topic) return false;
  const server = (process.env.CONTACT_NTFY_SERVER || "https://ntfy.sh").replace(/\/$/, "");
  const headers: Record<string, string> = {
    Title: rfc2047(`akvaithi.page: ${n.name.trim()}`.slice(0, 200)),
    Tags: "envelope",
    Priority: "4",
  };
  if (process.env.CONTACT_NTFY_TOKEN) headers.Authorization = `Bearer ${process.env.CONTACT_NTFY_TOKEN}`;
  const body = [`From: ${n.name.trim()} <${n.email.trim()}>`, n.about.length ? `About: ${n.about.join(", ")}` : "", "", n.message.trim() || "(no message)"]
    .filter((l, i) => l || i > 1)
    .join("\n");
  const r = await fetch(`${server}/${encodeURIComponent(topic)}`, { method: "POST", headers, body, signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error(`ntfy ${r.status}`);
  return true;
}

async function store(n: Note, ip: string) {
  const file = process.env.CONTACT_INBOX;
  if (!file) return false;
  await mkdir(dirname(file), { recursive: true });
  const rec = { at: new Date().toISOString(), name: n.name.trim(), email: n.email.trim(), about: n.about, message: n.message.trim(), ip };
  await appendFile(file, JSON.stringify(rec) + "\n", { mode: 0o600 });
  return true;
}

function reply(req: Request, status: number, body: { ok: boolean; error?: string }) {
  const wantsJson = (req.headers.get("accept") || "").includes("application/json");
  if (wantsJson) return Response.json(body, { status, headers: { "cache-control": "no-store" } });
  // the form posted without JavaScript: answer with a small page that links back
  const msg = body.ok
    ? "Sealed and sent. I will write back soon."
    : body.error === "slow down"
      ? "Too many envelopes from here at once. Please try again in a few minutes."
      : "That did not go through.";
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Contact · Arun Vaithianathan</title>
<body style="font:17px/1.5 Georgia,serif;background:#0a0b0c;color:#e9ebee;max-width:36rem;margin:20vh auto;padding:0 24px">
<p>${msg}</p><p>${body.ok ? "" : 'You can also email <a style="color:#e9ebee" href="mailto:akvaithi.tech@gmail.com">akvaithi.tech@gmail.com</a>. '}<a style="color:#e9ebee" href="/#sign">Back to the site</a></p></body></html>`;
  return new Response(html, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}

export async function POST(req: Request) {
  const ip = clientIp(req);
  let n: Note;
  try {
    n = await readNote(req);
  } catch {
    return reply(req, 400, { ok: false, error: "bad request" });
  }
  // bots: the hidden field is filled, or the form came back too fast. Look like success.
  if (n.website || (n.t && Date.now() - n.t < MIN_MS)) return reply(req, 200, { ok: true });
  const bad = check(n);
  if (bad) return reply(req, 400, { ok: false, error: `check the ${bad}` });
  if (limited(ip)) return reply(req, 429, { ok: false, error: "slow down" });
  if (!process.env.CONTACT_NTFY_TOPIC && !process.env.CONTACT_INBOX) return reply(req, 503, { ok: false, error: "not configured" });
  const results = await Promise.allSettled([push(n), store(n, ip)]);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value);
  for (const r of results) if (r.status === "rejected") console.error("contact:", r.reason);
  return delivered ? reply(req, 200, { ok: true }) : reply(req, 502, { ok: false, error: "not delivered" });
}
