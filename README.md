# akvaithi.page

The portfolio of [Arun Vaithianathan](https://linkedin.com/in/akvaithi): chemical engineering at Texas A&M,
the software behind it, and photography.

One front page, built from the **Materialize IX** design: a WebGL intro in which petroleum coke becomes a
graphite lattice, a screen of code, a film strip and finally a developed portrait; project cards that
materialize from dots and unroll into drawing sheets (with data sheets, exploded views and a CAD cursor);
a revision table for experience; an aperture that opens onto the photography; a light table of every photo;
video previews; and a contact title block with a print-order envelope. Cloud 9 run galleries live at
`/creative/cloud9`. The old `/professional`, `/creative` and `/contact` pages redirect to the front page's sections.

## Stack

Next.js 16 (App Router, Turbopack), React 19, TypeScript, GSAP (SplitText). The front page's engines are
plain JavaScript on canvas and WebGL. Cloud 9 keeps the earlier Tailwind design.

## Where things are

| What | Where |
|---|---|
| **All copy and records** (projects, data sheets, experience, resume sheet, photos, videos, links) | `src/content/site.ts` |
| Front page markup, server-rendered | `src/app/(site)/page.tsx` |
| Front page styles | `src/app/(site)/home.css` |
| Engine loader (client) | `src/app/(site)/Engines.tsx` |
| Engines, card drawings, page wiring | `src/engine/lab.js`, `src/engine/motifs.js`, `src/engine/main.js` |
| Contact form endpoint | `src/app/api/contact/route.ts` |
| Cloud 9 (own root layout) | `src/app/(legacy)/` |
| Intro portrait, project images, OG photo | `public/site/` |
| Photos and thumbnails | `public/images/`, `public/thumbs/` (`node scripts/build-catalog.mjs`) |

Every word is server-rendered, so the page reads fully without JavaScript (the full project records show
in place of the drawing sheets). With JavaScript, `Engines.tsx` decodes the portrait and prints, then binds
the engines to the existing markup.

**Content rules** are at the top of `src/content/site.ts`: the graphitization research stays at the public
level (no temperatures, yields, additives or run data), every claim keeps its honest scope, no new numbers,
no phone number or other sensitive details, and no em dashes.

### Changing the engines

`src/engine/lab.js` holds the engines (first ported from the prototype, now edited directly),
`src/engine/motifs.js` the engineering card drawings, and `src/engine/main.js` the page wiring.
`design/` keeps the original prototype and its handoff notes locally and is git-ignored.

## Development

```bash
npm install
npm run dev          # http://localhost:3000
npm run build
npm run test:e2e     # smoke test in the installed Chrome; BASE=http://localhost:3000 by default
```

Design-only toggles from the prototype work in development only, from the address bar: `?theme=light|dark`,
`?at=18:30` (sun position), `?wb=`, `?sun=0`, `?cad=0`, `?ring=zoom`, `?len=short`, and so on.

## Contact form

`POST /api/contact` takes JSON from the page or a plain form post (no JavaScript), checks a hidden field, the
time on the page, lengths and a per-address rate limit, then delivers through whichever of these is set:

| Variable | Use |
|---|---|
| `CONTACT_NTFY_TOPIC` | ntfy topic for a push per note (`CONTACT_NTFY_SERVER`, default ntfy.sh; `CONTACT_NTFY_TOKEN` for a protected topic) |
| `CONTACT_INBOX` | path of a JSONL file to append each note to |

With neither set it answers 503 and the page offers the email address instead. On akvcloud the variables come
from `/srv/fast/apps/portfolio/contact.env` (optional; see the compose file).

## Deployment

Self-hosted on **akvcloud**. One Caddy container (`portfolio-web`, `127.0.0.1:8100`) fronts the Next.js
standalone server (`portfolio-app`). The same Caddy serves the Cloud 9 photos straight from disk under
`/cloud9/`, plus the cookieless analytics script from the akvcloud beacon. Cloudflare Tunnel routes
`akvaithi.page`, `www.` and `photos.` to it. `photos.` permanently redirects to `/cloud9/…`, so old links
keep working.

```bash
ssh akvcloud /srv/fast/apps/portfolio/repo/deploy/akvcloud/update.sh   # pull, build, ship
```

`deploy/akvcloud/` holds the Caddyfile, the compose file and `update.sh`. Each build becomes
`releases/<sha>/`, and `releases/current` points at the live one. The script keeps the last three
releases, so rolling back is a symlink change plus `docker restart portfolio-app`.

## License

All code is MIT-licensed, except the GSAP library (GreenSock standard license). Photography in `public/images/`
and `public/site/` is © Arun Vaithianathan, all rights reserved.
