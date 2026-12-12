import { Engines } from "./Engines";
import {
  CV,
  EXPERIENCE,
  FEATURED,
  PHOTOS,
  PORTRAIT,
  PROJECTS,
  REELS,
  SITE,
  STUDIO,
  VIDEOS,
  WORDS,
  type Link,
} from "@/content/site";

// Every word on this page is server-rendered: recruiters, search engines and screen
// readers get it all without JavaScript. <Engines /> then adds the canvases and motion.

const pad = (n: number) => String(n).padStart(2, "0");
/* the work that leads: wide plates in the Engineering grid (see home.css for the layout it assumes) */
const FEATURE = new Set(["graphite", "researchfinder"]);
const ext = (href: string) => (/^https?:/.test(href) ? { target: "_blank", rel: "noopener" } : {});

function Links({ links }: { links: Link[] }) {
  if (!links.length) return null;
  return (
    <p className="mono rec-links">
      {links.map(([l, h]) => (
        <a key={h} href={h} {...ext(h)}>
          {l}
        </a>
      ))}
    </p>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip mono" href="#eng">
        Skip to the work
      </a>
      <header className="bar">
        <a className="mark" href="#top" aria-label={`${SITE.name}, back to top`} />
        <div id="lring" />
        <nav className="mono" aria-label="Site">
          <button type="button" id="cvbtn" className="exp">
            Resume
          </button>
          <button type="button" id="cmdk" className="exp">
            Search <span className="kbd">⌘K</span>
          </button>
        </nav>
      </header>

      <main>
        <div id="top" />
        <section className="story exp" aria-label="Introduction">
          <div className="stage">
            <canvas className="eng" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="fallback" src={PORTRAIT.src} alt={`${SITE.name} at Grand Central Terminal, New York`} />
            <div className="ch name">
              <h1>{SITE.name}</h1>
              <p data-w="sub">{WORDS.sub}</p>
              <ul className="facts mono">
                {WORDS.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="ch">
              <h2>{WORDS.h1}</h2>
            </div>
            <div className="ch">
              <h2>{WORDS.h2}</h2>
            </div>
            <div className="ch">
              <h2>{WORDS.h3}</h2>
            </div>
            <div className="ch">
              <h2>{WORDS.h4}</h2>
              <p>{WORDS.p4}</p>
            </div>
            <div className="rail mono" aria-hidden="true">
              <span>{WORDS.k1}</span>
              <span>{WORDS.k2}</span>
              <span>{WORDS.k3}</span>
              <span>{WORDS.k4}</span>
            </div>
            <div className="credit mono" aria-hidden="true">
              {PORTRAIT.credit}
            </div>
            <a className="hint mono" href="#eng">
              See the work <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section id="eng" className="wrap exp">
          <div className="head">
            <h2>
              <span className="n mono">01</span> Engineering
            </h2>
            <span className="mono sub">Click a project to open its sheet.</span>
          </div>
          <div className="plates2" id="plates">
            {PROJECTS.map((p, i) => (
              <article className={FEATURE.has(p.slug) ? "plate2 feat" : "plate2"} key={p.slug}>
                {/* the whole card opens the sheet; the links sit above that button so they stay clickable */}
                <button type="button" className="open" aria-label={`${p.t}. Open its sheet.`} />
                <span className="mono n">{pad(i + 1)}</span>
                <canvas width={600} height={200} aria-hidden="true" />
                <h3 className="h">{p.t}</h3>
                <span className="r">{p.r}</span>
                <span className="meta mono">{p.m}</span>
                {p.links && p.links.length > 0 ? (
                  <span className="lk mono">
                    {p.links.slice(0, 3).map(([l, h]) => (
                      <a key={h} href={h} {...(/^https?:/.test(h) ? { target: "_blank", rel: "noopener" } : {})}>
                        {l} <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </span>
                ) : (
                  <span className="more mono">Open</span>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="exp" className="wrap exp">
          <div className="head">
            <h2>
              <span className="n mono">02</span> Experience
            </h2>
            <span className="mono sub">Click a row to open its sheet.</span>
          </div>
          <div className="revt mono" id="revt">
            <div className="rh" aria-hidden="true">
              <span>No.</span>
              <span>Role</span>
              <span>Where</span>
              <span>When</span>
              <span />
            </div>
            {EXPERIENCE.map((e, k) => (
              <button type="button" className="rr" key={e.slug} aria-label={`${e.t}, ${e.where}, ${e.when}. Open its sheet.`}>
                <span className="dw">AV-X-{pad(k + 1)}</span>
                <span className="t">{e.t}</span>
                <span className="w">{e.where}</span>
                <span className="n">{e.when}</span>
                <span className="o">Open</span>
              </button>
            ))}
          </div>
        </section>

        {/* The full records. With JavaScript they open as drawing sheets instead, so this is
            shown only when it is off. */}
        <section className="wrap records" aria-label="Project and experience records">
          {[...PROJECTS.map((p) => ({ ...p, kind: "Project" })), ...EXPERIENCE.map((e) => ({ ...e, kind: "Experience" }))].map((r) => (
            <article key={r.kind + r.slug} id={`rec-${r.slug}`}>
              <h3>{r.t}</h3>
              <p className="mono">{r.role}</p>
              <p>{r.sum}</p>
              <ul>
                {r.built.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              {r.res.length > 0 && <p>{r.res.join(". ")}.</p>}
              {r.note && <p className="mono">Note: {r.note}</p>}
              <p className="mono">{r.stack.join(" · ")}</p>
              <Links links={r.links} />
              {r.priv && <p className="mono">{r.priv}</p>}
              {r.photos && r.photos.length > 0 && (
                <div className="rec-photos">
                  {r.photos.map((ph) => (
                    <figure key={ph.src}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={ph.src.replace(/\.webp$/, ".480.webp")} alt={ph.alt} loading="lazy" decoding="async" width={240} height={160} />
                      <figcaption className="mono">
                        {ph.pdf ? <a href={ph.pdf}>{ph.caption} (PDF)</a> : ph.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </article>
          ))}
        </section>

        <section className="irisx exp" id="irisx" aria-label="Into the photography">
          <div className="ix-stage">
            <canvas aria-hidden="true" />
            <div className="ix-title">
              <span className="mono">03</span>
              <span className="serif">Photography</span>
            </div>
            <div className="ix-f mono" aria-hidden="true">
              <span id="fnum">f/16</span>
              <span>Aperture opening</span>
            </div>
          </div>
        </section>

        <section id="photo" className="wrap exp">
          <div className="head">
            <h2>
              <span className="n mono">03</span> Photography
            </h2>
            <span className="mono sub" id="pline">
              {STUDIO.shoots} client shoots since 2020
            </span>
          </div>
          <p className="lead" id="plead">
            {STUDIO.line}
          </p>
          <div className="gallery" id="gallery">
            {FEATURED.map((k, n) => {
              const p = PHOTOS[k];
              return (
                <button type="button" key={p.id} data-k={k} aria-label={`Print ${n + 1} of ${FEATURED.length}, ${p.title}: ${p.alt}. Open it.`}>
                  <span className="fr">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.thumb} alt={p.alt} width={960} height={640} loading={n === 0 ? "eager" : "lazy"} decoding="async" />
                  </span>
                  <span className="cap mono">
                    {String(n + 1).padStart(2, "0")} · {p.title}
                  </span>
                </button>
              );
            })}
          </div>
          <button type="button" className="tease" id="tease" aria-label="Open the light table with every photograph">
            <canvas width={2400} height={300} aria-hidden="true" />
            <span className="tl">
              <span className="serif">The light table</span>
              <span className="mono" id="tcount">
                {PHOTOS.length} frames · filter, scatter, look closer
              </span>
            </span>
            <span className="mono go">Open</span>
          </button>
          <noscript>
            <p className="photo-more mono">The light table holds all {PHOTOS.length} photographs and needs JavaScript.</p>
          </noscript>
          <p className="photo-more mono">
            <a href={SITE.links.instagram} {...ext(SITE.links.instagram)}>
              Instagram
            </a>
            <a href={SITE.links.cloud9}>Cloud 9 run photos</a>
          </p>
        </section>

        <section id="video" className="wrap exp">
          <div className="head">
            <h2>
              <span className="n mono">04</span> Video
            </h2>
            <span className="mono sub">YouTube<span className="hov-only"> · hover to scrub</span></span>
          </div>
          <div className="nums">
            <div>
              <canvas id="n1" width={520} height={150} aria-hidden="true" />
              <span className="sr">{REELS.subs}</span>
              <span className="mono">subscribers</span>
            </div>
            <div>
              <canvas id="n2" width={520} height={150} aria-hidden="true" />
              <span className="sr">{REELS.views}</span>
              <span className="mono">views</span>
            </div>
          </div>
          <div id="reel" className="reel">
            {VIDEOS.map((v, k) => (
              <a
                key={v.id}
                className={`vc${k === 0 ? " big" : ""}`}
                href={`https://www.youtube.com/watch?v=${v.id}`}
                target="_blank"
                rel="noopener"
                aria-label={`${v.title}, on YouTube`}
              >
                <span className="vf">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`} alt="" width={1280} height={720} loading="lazy" decoding="async" />
                  <span className="vbar">
                    <i />
                  </span>
                  <span className="vtc mono" />
                </span>
                <span className="vt">{v.title}</span>
                <span className="vm mono">{v.note ? `${v.note} · ` : ""}Watch on YouTube</span>
                {k === 0 && <span className="vstrip" aria-hidden="true" />}
              </a>
            ))}
          </div>
          <p className="vline" id="vline">
            {REELS.line}
          </p>
        </section>

        <section className="wrap exp sheetx" id="sign" aria-label="Contact">
          <div className="dsheet">
            <div className="zn top mono" aria-hidden="true">
              <span>6</span><span>5</span><span>4</span><span>3</span><span>2</span><span>1</span>
            </div>
            <div className="dmain">
              <div className="dl">
                <span className="mono k">05 · Contact</span>
                <h2 className="serif">Say hello.</h2>
                <p>For engineering roles, photo shoots, or something that needs both.</p>
                <ul className="dlinks mono">
                  <li><a href={SITE.links.email}>Email</a></li>
                  <li><a href={SITE.links.resume}>Resume</a></li>
                  <li><a href={SITE.links.github} {...ext(SITE.links.github)}>GitHub</a></li>
                  <li><a href={SITE.links.linkedin} {...ext(SITE.links.linkedin)}>LinkedIn</a></li>
                  <li><a href={SITE.links.youtube} {...ext(SITE.links.youtube)}>YouTube</a></li>
                  <li><a href={SITE.links.instagram} {...ext(SITE.links.instagram)}>Instagram</a></li>
                </ul>
                <Envelope />
              </div>
            </div>
            <div className="zn bot mono" aria-hidden="true">
              <span>6</span><span>5</span><span>4</span><span>3</span><span>2</span><span>1</span>
            </div>
          </div>
        </section>
      </main>

      <div className="rackout mono" id="rackout" aria-hidden="true" />

      <footer className="foot mono exp">
        <span>
          {SITE.name} · {SITE.location}
        </span>
        <span>
          <a href={SITE.links.resume}>Resume</a> · <a href={SITE.links.github} {...ext(SITE.links.github)}>GitHub</a> ·{" "}
          <a href={SITE.links.linkedin} {...ext(SITE.links.linkedin)}>LinkedIn</a> ·{" "}
          <a href={SITE.links.youtube} {...ext(SITE.links.youtube)}>YouTube</a>
        </span>
      </footer>

      {/* The resume as plain text, for readers without JavaScript; the Resume button opens it as a sheet. */}
      <noscript>
        <section className="wrap records" aria-label="Resume">
          <h2>Resume</h2>
          {CV.map(([h, rows]) => (
            <div key={h}>
              <h3>{h}</h3>
              <ul>
                {rows.map(([a, b, c]) => (
                  <li key={a + b}>
                    {a}: {b}
                    {c ? ` (${c})` : ""}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p>
            <a href={SITE.links.resume}>Resume as PDF</a>
          </p>
        </section>
      </noscript>

      <Engines />
    </>
  );
}

/* The print order envelope. Posts to /api/contact; with JavaScript the page shows the
   answer in place, without it the route replies with a short page of its own. */
function Envelope() {
  return (
    <form className="env" id="env" action="/api/contact" method="post" aria-label="Send a note">
      <div className="flap" aria-hidden="true" />
      <div className="eh mono">
        <span>Print order envelope</span>
        <span id="envno">No. 0001</span>
      </div>
      <label className="mono">
        Name
        <input name="n" required maxLength={120} autoComplete="name" />
      </label>
      <label className="mono">
        Email
        <input name="e" type="email" required maxLength={200} autoComplete="email" />
      </label>
      <fieldset className="mono">
        <legend>About</legend>
        <label><input type="checkbox" name="f" value="An engineering role" />Engineering role</label>
        <label><input type="checkbox" name="f" value="A photo shoot" />Photo shoot</label>
        <label><input type="checkbox" name="f" value="A video" />Video</label>
        <label><input type="checkbox" name="f" value="Hello" />Just hello</label>
      </fieldset>
      <label className="mono">
        Message
        <textarea name="m" rows={3} maxLength={4000} />
      </label>
      {/* spam traps: a field people never see, and the time the form was opened */}
      <label className="hp" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <input type="hidden" name="t" defaultValue="" />
      <div className="erow">
        <button type="submit" className="chip">
          Seal and send
        </button>
        <span className="mono envr" id="envr" role="status" aria-live="polite">
        </span>
      </div>
    </form>
  );
}
