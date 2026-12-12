/* The engineering cards' drawings, one per project. Illustrative only: no lab data.

   drawMotif(canvas, key, u, colors) draws at the canvas's own size (its backing store is already
   CSS size x DPR), so lines stay crisp. u is the phase of a seamless loop: u = 0 is the finished
   picture, and 0 -> 1 replays the process and lands back on it, so hover can stop on any whole cycle.
   colors: { ink, accent, paper } as CSS colors. */
/* eslint-disable */

const TAU = Math.PI * 2;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const seg = (u, a, b) => clamp((u - a) / (b - a), 0, 1);
const ease = (t) => t * t * (3 - 2 * t);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
function rnd(seed) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
/* a "replay": quick fade of the finished state, then the process runs again and settles */
const replay = (u, a = 0.12, b = 0.82) => (u < a ? 1 - ease(u / a) : ease(seg(u, a, b)));

export const PERIOD = { graphite: 3600, xrd: 3400, simulation: 3800, lunar: 4200, researchfinder: 3800, refraction: 3800, rov: 4400, photogrammetry: 5200, jpghdr: 3600, halo: 4600, modustep: 4400, chemdata: 4200, synth: 4200 };
export const has = (k) => k in DRAW;

export function drawMotif(c, key, u, col) {
  const g = c.getContext("2d"), W = c.width, H = c.height;
  if (!W || !H) return;
  const s = Math.max(1, W / Math.max(1, c.clientWidth || W)); // device px per CSS px
  g.save();
  g.clearRect(0, 0, W, H);
  g.lineCap = "round";
  g.lineJoin = "round";
  const K = { g, W, H, s, u: ((u % 1) + 1) % 1, ink: col.ink, acc: col.accent, paper: col.paper || "transparent", lw: 1.25 * s };
  g.lineWidth = K.lw;
  g.strokeStyle = K.ink;
  g.fillStyle = K.ink;
  DRAW[key](K);
  g.restore();
}

/* small helpers */
function mono(K, text, x, y, size = 9, align = "left", color) {
  const { g, s } = K;
  g.save();
  g.font = `500 ${size * s}px ${getComputedStyle(document.body).getPropertyValue("--mono") || "ui-monospace, monospace"}`;
  g.textAlign = align;
  g.textBaseline = "middle";
  g.fillStyle = color || K.ink;
  g.fillText(text, x, y);
  g.restore();
}
function dot(K, x, y, r, color) { const { g } = K; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = color || K.ink; g.fill(); }
function line(K, pts) { const { g } = K; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }
function rrect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

const DRAW = {
  /* three graphene sheets: turbostratic (twisted, offset) at rest in the loop's middle, ABAB-registered
     at the finished state, with the interlayer spacing marked */
  graphite(K) {
    const { g, W, H, s, u } = K;
    const reg = 1 - (u < 0.5 ? ease(seg(u, 0.05, 0.3)) : 1 - ease(seg(u, 0.55, 0.9))); // 1 = registered
    const r = Math.min(W / 30, H / 7), flat = 0.4, gap = H * 0.25, cx = W * 0.46, cy0 = H * 0.78;
    const cols = Math.ceil((W * 0.72) / (r * Math.sqrt(3))) + 2, rows = 5;
    for (let L = 0; L < 3; L++) {
      const cy = cy0 - L * gap, alpha = [0.45, 0.7, 1][L];
      const twist = (1 - reg) * [0.0, 0.32, -0.22][L], dx = (1 - reg) * [0, 0.9, -0.6][L] * r + (L % 2) * r * reg * 1.0;
      g.save();
      // the sheet's outline: a flattened parallelogram that stays put while the lattice moves inside it
      const hw = W * 0.36, hh = r * rows * 0.75 * flat;
      g.beginPath(); g.moveTo(cx - hw, cy); g.lineTo(cx - hw + hh * 1.6, cy - hh); g.lineTo(cx + hw + hh * 1.6, cy - hh); g.lineTo(cx + hw, cy); g.closePath();
      g.globalAlpha = alpha * 0.08; g.fillStyle = K.ink; g.fill();
      g.clip();
      g.globalAlpha = alpha; g.lineWidth = K.lw * 0.9;
      g.beginPath();
      const ca = Math.cos(twist), sa = Math.sin(twist);
      const P = (x, y) => { const X = x * ca - y * sa + dx, Y = x * sa + y * ca; return [cx + X + Y * 0.0, cy - hh / 2 + Y * flat]; };
      for (let j = -rows; j <= rows; j++)
        for (let i = -cols; i <= cols; i++) {
          const x = i * r * Math.sqrt(3) + (j & 1) * r * Math.sqrt(3) / 2, y = j * r * 1.5;
          for (let k = 0; k < 3; k++) { // three of six edges per cell: no edge drawn twice
            const a0 = Math.PI / 6 + (k * Math.PI) / 3, a1 = a0 + Math.PI / 3;
            const p0 = P(x + r * Math.cos(a0), y + r * Math.sin(a0)), p1 = P(x + r * Math.cos(a1), y + r * Math.sin(a1));
            g.moveTo(p0[0], p0[1]); g.lineTo(p1[0], p1[1]);
          }
        }
      g.stroke();
      g.restore();
    }
    // interlayer spacing, once the layers are in register
    const a = ease(seg(reg, 0.7, 1));
    if (a > 0.01) {
      const x = W * 0.9, y1 = cy0 - gap * 2 - r * 0.9, y2 = cy0 - gap - r * 0.9;
      g.globalAlpha = a; g.strokeStyle = K.acc; g.lineWidth = K.lw;
      line(K, [[x - 4 * s, y1], [x + 4 * s, y1]]); line(K, [[x - 4 * s, y2], [x + 4 * s, y2]]); line(K, [[x, y1], [x, y2]]);
      mono(K, "d002", x - 8 * s, (y1 + y2) / 2, 9, "right", K.acc);
      g.globalAlpha = 1;
    }
  },

  /* a scan with the (002) peak; the fit draws over the data, then the peak is marked */
  xrd(K) {
    const { g, W, H, s, u } = K;
    const x0 = W * 0.04, x1 = W * 0.96, base = H * 0.86, top = H * 0.12, r = rnd(7);
    const pk = 0.46, wd = 0.045;
    const prof = (t) => { const x = (t - pk) / wd, gau = Math.exp(-x * x * 0.693), lor = 1 / (1 + x * x); return 0.58 * gau + 0.42 * lor; };
    const shoulder = (t) => 0.13 * Math.exp(-Math.pow((t - pk + 0.065) / 0.06, 2));
    const bg = (t) => 0.06 + 0.05 * (1 - t);
    const Y = (v) => base - v * (base - top);
    // axis
    g.globalAlpha = 0.35; line(K, [[x0, base], [x1, base]]);
    for (let i = 0; i <= 10; i++) { const x = x0 + ((x1 - x0) * i) / 10; line(K, [[x, base], [x, base + (i % 5 ? 2 : 4) * s]]); }
    g.globalAlpha = 1;
    // data as points
    const n = 120;
    for (let i = 0; i <= n; i++) {
      const t = i / n, v = bg(t) + prof(t) * 0.92 + shoulder(t) + (r() - 0.5) * 0.045;
      dot(K, x0 + (x1 - x0) * t, Y(v), 0.95 * s);
    }
    // the fit, drawn left to right
    const f = replay(u, 0.1, 0.75);
    g.lineWidth = K.lw * 1.2; g.strokeStyle = K.acc;
    g.beginPath();
    const m = Math.floor(240 * f);
    for (let i = 0; i <= m; i++) { const t = i / 240, v = bg(t) + prof(t) * 0.92 + shoulder(t), x = x0 + (x1 - x0) * t; i ? g.lineTo(x, Y(v)) : g.moveTo(x, Y(v)); }
    g.stroke();
    // peak marker
    const a = ease(seg(f, 0.85, 1));
    if (a > 0.01) {
      const x = x0 + (x1 - x0) * pk; g.globalAlpha = a; g.setLineDash([2 * s, 3 * s]); g.strokeStyle = K.acc; g.lineWidth = K.lw;
      line(K, [[x, base], [x, top - 2 * s]]); g.setLineDash([]);
      mono(K, "(002)", x + 6 * s, top + 4 * s, 9, "left", K.acc); g.globalAlpha = 1;
    }
    mono(K, "2θ", x1, Math.min(K.H - 5 * s, base + 9 * s), 9, "right");
  },

  /* modelled burn-off: TGA mass loss in two steps (disordered carbon first, graphitic later), DTG below */
  simulation(K) {
    const { g, W, H, s, u } = K;
    const x0 = W * 0.04, x1 = W * 0.96, yt = H * 0.2, yb = H * 0.62, dB = H * 0.94;
    const sig = (t, c, w) => 1 / (1 + Math.exp(-(t - c) / w));
    const mass = (t) => 1 - 0.32 * sig(t, 0.36, 0.035) - 0.6 * sig(t, 0.7, 0.04);
    const dtg = (t) => 0.32 * Math.exp(-Math.pow((t - 0.36) / 0.05, 2)) + 0.6 * Math.exp(-Math.pow((t - 0.7) / 0.06, 2));
    const X = (t) => x0 + (x1 - x0) * t, Ym = (v) => yb - (yb - yt) * v, Yd = (v) => dB - v * H * 0.34;
    // DTG, shaded: the first (disordered) peak in the accent
    const shade = (a, b, color, alpha) => { g.beginPath(); g.moveTo(X(a), dB); for (let t = a; t <= b; t += 0.004) g.lineTo(X(t), Yd(dtg(t))); g.lineTo(X(b), dB); g.closePath(); g.globalAlpha = alpha; g.fillStyle = color; g.fill(); g.globalAlpha = 1; };
    const cur = u < 0.08 ? 1 - ease(u / 0.08) : ease(seg(u, 0.08, 0.92)); // the sweep's position; 1 = done
    shade(0, Math.min(0.52, cur), K.acc, 0.35);
    if (cur > 0.52) shade(0.52, cur, K.ink, 0.16);
    g.lineWidth = K.lw;
    line(K, Array.from({ length: 201 }, (_, i) => [X(i / 200), Yd(dtg(i / 200))]));
    line(K, Array.from({ length: 201 }, (_, i) => [X(i / 200), Ym(mass(i / 200))]));
    g.globalAlpha = 0.35; line(K, [[x0, dB], [x1, dB]]); g.globalAlpha = 1;
    mono(K, "TGA", x0, yt - 9 * s, 9); mono(K, "DTG", x0, dB - H * 0.3, 9);
    // the temperature cursor
    const a = u < 0.08 ? 0 : 1 - ease(seg(u, 0.9, 1));
    if (a > 0.01) { const x = X(cur); g.globalAlpha = a; g.strokeStyle = K.acc; line(K, [[x, yt], [x, dB]]); dot(K, x, Ym(mass(cur)), 2.4 * s, K.acc); g.globalAlpha = 1; }
  },

  /* the iron-oxygen battery, buried under a regolith blanket: by day the sun recharges it (the iron bed
     is reduced, oxygen goes back to the plant's tank); at night the bed oxidizes through the ceramic cell
     and power flows out. The still is night, the moment it exists for. */
  lunar(K) {
    const { g, W, H, s, u } = K;
    const R = W * 1.4, cxm = W * 0.5, cym = H + R - H * 0.6, surf = (x) => cym - Math.sqrt(R * R - (x - cxm) ** 2);
    // day runs u 0.1 to 0.6 (the sun crosses), night the rest; the still (u = 0) is night
    const day = u > 0.1 && u < 0.6, sunT = seg(u, 0.1, 0.6), nightK = day ? 0 : 1;
    if (day) { const sx = W * (0.08 + 0.84 * sunT), sy = H * 0.34 - Math.sin(sunT * Math.PI) * H * 0.22; dot(K, sx, sy, 5 * s, K.ink); g.globalAlpha = 0.3; g.beginPath(); g.arc(sx, sy, 9 * s, 0, TAU); g.stroke(); g.globalAlpha = 1; }
    else { const ex = W * 0.09, ey = H * 0.18, er = H * 0.08; g.beginPath(); g.arc(ex, ey, er, 0, TAU); g.globalAlpha = 0.55; g.stroke(); g.beginPath(); g.arc(ex, ey, er, -Math.PI / 2, Math.PI / 2); g.ellipse(ex, ey, er * 0.35, er, 0, Math.PI / 2, -Math.PI / 2, true); g.closePath(); g.globalAlpha = 0.35; g.fillStyle = K.ink; g.fill(); g.globalAlpha = 1; }
    // the horizon
    g.lineWidth = K.lw; g.beginPath(); g.arc(cxm, cym, R, Math.PI * 1.2, Math.PI * 1.8); g.stroke();
    // the buried unit: regolith blanket (hatched), the ceramic cell, the iron bed
    const bx = W * 0.4, bw = W * 0.3, top = surf(bx + bw / 2) + 3 * s, cellY = top + H * 0.1, bedY = cellY + H * 0.06, bedH = Math.min(H * 0.26, H * 0.95 - (cellY + H * 0.06));
    g.save(); g.beginPath(); g.rect(bx - W * 0.04, top, bw + W * 0.08, cellY - top); g.clip(); g.globalAlpha = 0.3;
    for (let x = bx - W * 0.06; x < bx + bw + W * 0.1; x += 5 * s) line(K, [[x, cellY], [x + 8 * s, top]]); g.restore(); g.globalAlpha = 1;
    g.lineWidth = K.lw * 1.6; line(K, [[bx, cellY], [bx + bw, cellY]]); g.lineWidth = K.lw;
    g.strokeRect(bx, bedY, bw, bedH);
    const r = rnd(9);
    for (let i = 0; i < 34; i++) { const x = bx + 4 * s + r() * (bw - 8 * s), y = bedY + 4 * s + r() * (bedH - 8 * s), k = r();
      const ox = nightK ? (u === 0 ? 1 : seg(u, 0.6 + k * 0.2, 0.75 + k * 0.2)) : 1 - seg(u, 0.1 + k * 0.25, 0.3 + k * 0.25); // oxidized fraction of this grain
      dot(K, x, y, 1.7 * s, ox > 0.5 ? K.acc : K.ink); }
    // the gas loop between bed and cell, and the power line out
    g.globalAlpha = 0.5; g.setLineDash([2 * s, 3 * s]); line(K, [[bx + bw + 6 * s, bedY + bedH / 2], [bx + bw + 6 * s, cellY]]); line(K, [[bx - 6 * s, cellY], [bx - 6 * s, bedY + bedH / 2]]); g.setLineDash([]); g.globalAlpha = 1;
    const px = bx + bw * 0.5, flowOut = !day;
    g.strokeStyle = flowOut ? K.acc : K.ink; g.globalAlpha = flowOut ? 1 : 0.35; line(K, [[px, cellY], [px, surf(px) - H * 0.2]]);
    if (flowOut) { const ay = surf(px) - H * 0.2; line(K, [[px, ay], [px - 3 * s, ay + 5 * s]]); line(K, [[px, ay], [px + 3 * s, ay + 5 * s]]); }
    g.globalAlpha = 1;
    mono(K, day ? "DAY · RECHARGE" : "NIGHT · POWER OUT", W * 0.97, H * 0.12, 8, "right", day ? K.ink : K.acc);
  },

  /* a student matched to three faculty across four schools; a drafted email goes out */
  researchfinder(K) {
    const { g, W, H, s, u } = K;
    const st = [W * 0.08, H * 0.5], rr = rnd(5), clusters = [[0.42, 0.26], [0.6, 0.72], [0.78, 0.3], [0.92, 0.68]];
    const fac = [];
    clusters.forEach(([cx, cy], ci) => { for (let i = 0; i < 9; i++) { const a = rr() * TAU, d = Math.sqrt(rr()) * Math.min(W * 0.07, H * 0.22); fac.push([W * cx + Math.cos(a) * d, H * cy + Math.sin(a) * d * 0.8, ci]); } });
    const picks = [4, 21, 30];
    const f = replay(u, 0.12, 0.7);
    // faint scan lines to everyone
    g.globalAlpha = 0.09; fac.forEach((p) => line(K, [st, [p[0], p[1]]])); g.globalAlpha = 1;
    fac.forEach((p, i) => dot(K, p[0], p[1], (picks.includes(i) ? 2.3 : 1.5) * s, picks.includes(i) && f > 0.6 ? K.acc : K.ink));
    // the matches
    g.strokeStyle = K.acc; g.lineWidth = K.lw;
    picks.forEach((k, i) => { const t = ease(seg(f, i * 0.2, i * 0.2 + 0.5)); if (t <= 0) return; const p = fac[k]; line(K, [st, [st[0] + (p[0] - st[0]) * t, st[1] + (p[1] - st[1]) * t]]); });
    // the student
    g.beginPath(); g.arc(st[0], st[1], 5 * s, 0, TAU); g.lineWidth = K.lw * 1.3; g.stroke(); dot(K, st[0], st[1], 2 * s, K.acc);
    // an envelope travels along the best match
    const e = seg(u, 0.72, 0.97);
    if (e > 0 && e < 1) {
      const p = fac[picks[0]], x = st[0] + (p[0] - st[0]) * ease(e), y = st[1] + (p[1] - st[1]) * ease(e), w = 9 * s, h = 6 * s;
      g.fillStyle = K.paper === "transparent" ? K.ink : K.paper; g.strokeStyle = K.acc; g.lineWidth = K.lw;
      g.beginPath(); g.rect(x - w / 2, y - h / 2, w, h); g.stroke(); line(K, [[x - w / 2, y - h / 2], [x, y + h * 0.1], [x + w / 2, y - h / 2]]);
    }
  },

  /* requirements on the left, resume lines on the right: each requirement quotes its evidence; one gap asks */
  refraction(K) {
    const { g, W, H, s, u } = K;
    const cw = W * 0.2, ch = Math.min(H * 0.18, 16 * s), cx = W * 0.04, rows = [0.2, 0.5, 0.8];
    const lx = W * 0.5, lw = [0.42, 0.33, 0.45, 0.28, 0.4, 0.36], ly = (i) => H * (0.12 + i * 0.152), lh = Math.max(2 * s, H * 0.045);
    // resume lines
    lw.forEach((w, i) => { g.globalAlpha = 0.5; g.fillRect(lx, ly(i) - lh / 2, W * w, lh); });
    g.globalAlpha = 1;
    // requirement chips
    rows.forEach((fy, i) => { g.lineWidth = K.lw; rrect(g, cx, H * fy - ch / 2, cw, ch, ch / 2); g.stroke(); g.globalAlpha = 0.6; g.fillRect(cx + ch * 0.6, H * fy - lh / 2, cw * (0.5 - i * 0.08), lh); g.globalAlpha = 1; });
    // evidence: chip -> the quoted span of a line
    const links = [[0, 1, 0.08, 0.6], [1, 4, 0.2, 0.75]];
    links.forEach(([c, l, a, b], i) => {
      const t = ease(seg(replay(u, 0.1, 0.8), i * 0.3, i * 0.3 + 0.55)); if (t <= 0) return;
      const y0 = H * rows[c], y1 = ly(l), x0 = cx + cw, x1 = lx + W * lw[l] * a;
      g.strokeStyle = K.acc; g.lineWidth = K.lw; g.globalAlpha = t;
      g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 + W * 0.1, y0, x1 - W * 0.1, y1, x1, y1); g.stroke();
      g.globalAlpha = 0.35 * t; g.fillStyle = K.acc; g.fillRect(x1, y1 - lh * 1.6, W * lw[l] * (b - a) * t, lh * 3.2); g.globalAlpha = 1;
    });
    // the gap: no line proves the third requirement, so it asks
    const q = ease(seg(replay(u, 0.1, 0.8), 0.75, 1));
    if (q > 0.01) {
      const x = cx + cw + W * 0.08, y = H * rows[2];
      g.globalAlpha = q; g.strokeStyle = K.acc; g.setLineDash([2 * s, 3 * s]); line(K, [[cx + cw, y], [x - 7 * s, y]]); g.setLineDash([]);
      g.beginPath(); g.arc(x, y, 7 * s, 0, TAU); g.stroke(); mono(K, "?", x, y + 0.5 * s, 10, "center", K.acc); g.globalAlpha = 1;
    }
  },

  /* the vehicle from above: four vectored thrusters at 45 degrees and four vertical ones; thrust goes
     through surge, sway, yaw and heave and back to hold */
  rov(K) {
    const { g, W, H, s, u } = K;
    const cx = W * 0.5, cy = H * 0.52, fw = Math.min(W * 0.36, H * 1.25), fh = fw * 0.62;
    const phases = [[0.05, 0.27, "surge"], [0.27, 0.49, "sway"], [0.49, 0.71, "yaw"], [0.71, 0.93, "heave"]];
    let mode = null, k = 0;
    for (const [a, b, m] of phases) if (u >= a && u < b) { mode = m; k = Math.sin(((u - a) / (b - a)) * Math.PI); }
    const yaw = mode === "yaw" ? 0.22 * k : 0, tx = mode === "surge" ? fw * 0.12 * k : 0, ty = mode === "sway" ? fh * 0.18 * k : 0;
    g.save(); g.translate(cx + tx, cy + ty); g.rotate(yaw);
    g.lineWidth = K.lw; rrect(g, -fw / 2, -fh / 2, fw, fh, fh * 0.16); g.stroke();
    g.globalAlpha = 0.4; rrect(g, -fw * 0.2, -fh * 0.22, fw * 0.4, fh * 0.44, fh * 0.08); g.stroke(); g.globalAlpha = 1;
    // the bow: a small chevron on the front edge
    line(K, [[fw / 2 - 9 * s, -5 * s], [fw / 2 - 3 * s, 0], [fw / 2 - 9 * s, 5 * s]]);
    // horizontal thrusters, vectored at 45 degrees; their thrust per mode
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    const T = { surge: [1, 1, 1, 1], sway: [1, -1, 1, -1], yaw: [1, -1, -1, 1] };
    corners.forEach(([sx, sy], i) => {
      const x = (sx * fw) / 2 * 0.86, y = (sy * fh) / 2 * 0.8, a = Math.atan2(sy, sx) + Math.PI / 2 * (sx * sy > 0 ? 1 : -1);
      g.save(); g.translate(x, y); g.rotate(sx * sy > 0 ? Math.PI / 4 : -Math.PI / 4);
      rrect(g, -6 * s, -3.5 * s, 12 * s, 7 * s, 2 * s); g.stroke();
      const th = mode && T[mode] ? T[mode][i] * k : 0;
      if (Math.abs(th) > 0.02) { g.strokeStyle = K.acc; g.lineWidth = K.lw * 1.3; const L = 16 * s * th; line(K, [[0, 0], [L, 0]]); line(K, [[L, 0], [L - Math.sign(L) * 4 * s, -3 * s]]); line(K, [[L, 0], [L - Math.sign(L) * 4 * s, 3 * s]]); }
      g.restore();
    });
    // vertical thrusters: rings that fill on heave
    [[-0.22, -0.32], [0.22, -0.32], [0.22, 0.32], [-0.22, 0.32]].forEach(([fx, fy]) => {
      const x = fx * fw * 1.25, y = fy * fh * 1.05; g.beginPath(); g.arc(x, y, 4.5 * s, 0, TAU); g.stroke();
      if (mode === "heave" && k > 0.02) { g.globalAlpha = k; dot(K, x, y, 3 * s * k, K.acc); g.globalAlpha = 1; }
    });
    g.restore();
    mono(K, mode ? mode.toUpperCase() : "HOLD", W * 0.97, H * 0.12, 9, "right", mode ? K.acc : K.ink);
  },

  /* a low-poly object on a turntable, cameras on an orbit; each captures as it passes the front */
  photogrammetry(K) {
    const { g, W, H, s, u } = K;
    const cx = W * 0.5, cy = H * 0.5, R = Math.min(H * 0.32, W * 0.12), rot = u * TAU;
    // an icosahedron, rotated about the vertical axis and tipped toward the viewer
    const t = (1 + Math.sqrt(5)) / 2, V = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]];
    const F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
    const tip = 0.35, P = V.map(([x, y, z]) => { const n = Math.hypot(x, y, z), X = (x * Math.cos(rot) + z * Math.sin(rot)) / n, Z = (-x * Math.sin(rot) + z * Math.cos(rot)) / n, Y = y / n; const Y2 = Y * Math.cos(tip) - Z * Math.sin(tip), Z2 = Y * Math.sin(tip) + Z * Math.cos(tip); return [cx + X * R, cy - Y2 * R, Z2]; });
    // faces: front-facing ones lightly shaded, by a simple light from the upper left
    F.forEach((f) => {
      const [a, b, c] = f.map((i) => P[i]); const nz = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      if (nz <= 0) return; const lit = 0.08 + 0.12 * ((a[2] + b[2] + c[2]) / 3 + 1) / 2;
      g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.closePath(); g.globalAlpha = lit; g.fillStyle = K.ink; g.fill(); g.globalAlpha = 1; g.lineWidth = K.lw * 0.9; g.stroke();
    });
    // the orbit and the cameras
    const oa = W * 0.36, ob = H * 0.34;
    g.globalAlpha = 0.3; g.setLineDash([2 * s, 4 * s]); g.beginPath(); g.ellipse(cx, cy + H * 0.04, oa, ob, 0, 0, TAU); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU + Math.PI / 6, x = cx + Math.cos(a) * oa, y = cy + H * 0.04 + Math.sin(a) * ob;
      const front = Math.sin(a), flash = Math.max(0, Math.cos(((a - (Math.PI / 2 - rot)) % TAU + TAU) % TAU)) ** 24; // lights as the object's face turns to it
      const ang = Math.atan2(cy - y, cx - x), cs = 6 * s;
      g.save(); g.translate(x, y); g.rotate(ang); g.globalAlpha = 0.55 + 0.45 * (front > 0 ? 1 : 0.5);
      g.beginPath(); g.moveTo(cs, 0); g.lineTo(-cs * 0.7, -cs * 0.6); g.lineTo(-cs * 0.7, cs * 0.6); g.closePath();
      g.strokeStyle = flash > 0.05 ? K.acc : K.ink; g.stroke();
      if (flash > 0.05) { g.globalAlpha = flash; g.fillStyle = K.acc; g.fill(); }
      g.restore();
    }
  },

  /* the same scene as SDR and as HDR from a gain map: the split sweeps, and the histogram's highlights
     rise past the SDR ceiling */
  jpghdr(K) {
    const { g, W, H, s, u } = K;
    const fx = W * 0.03, fw = W * 0.56, fy = H * 0.1, fh = H * 0.8;
    const split = fx + fw * (u < 0.06 ? 0.5 : 0.5 + 0.42 * Math.sin(((u - 0.06) / 0.94) * TAU));
    const scene = (hdr) => {
      g.save(); g.beginPath(); g.rect(fx, fy, fw, fh); g.clip();
      // mountains and the sun, in ink; HDR: the sun burns brighter and blooms
      const sx = fx + fw * 0.7, sy = fy + fh * 0.32, sr = fh * 0.1;
      if (hdr) { const gr = g.createRadialGradient(sx, sy, 0, sx, sy, fh * 0.6); gr.addColorStop(0, K.acc); gr.addColorStop(1, "rgba(0,0,0,0)"); g.globalAlpha = 0.45; g.fillStyle = gr; g.fillRect(fx, fy, fw, fh); g.globalAlpha = 1; }
      g.beginPath(); g.arc(sx, sy, sr, 0, TAU); g.globalAlpha = hdr ? 1 : 0.35; g.fillStyle = hdr ? K.acc : K.ink; g.fill(); g.globalAlpha = 1;
      g.beginPath(); g.moveTo(fx, fy + fh); [[0, 0.72], [0.18, 0.5], [0.33, 0.66], [0.5, 0.42], [0.66, 0.62], [0.82, 0.55], [1, 0.7], [1, 1]].forEach(([a, b]) => g.lineTo(fx + fw * a, fy + fh * b));
      g.closePath(); g.globalAlpha = hdr ? 0.32 : 0.2; g.fillStyle = K.ink; g.fill(); g.globalAlpha = 1; g.lineWidth = K.lw; g.stroke();
      g.restore();
    };
    g.save(); g.beginPath(); g.rect(fx, fy, split - fx, fh); g.clip(); scene(false); g.restore();
    g.save(); g.beginPath(); g.rect(split, fy, fx + fw - split, fh); g.clip(); scene(true); g.restore();
    g.lineWidth = K.lw; g.strokeRect(fx, fy, fw, fh); line(K, [[split, fy - 3 * s], [split, fy + fh + 3 * s]]);
    mono(K, "SDR", fx + 4 * s, fy + fh + 8 * s, 8); mono(K, "HDR", fx + fw - 4 * s, fy + fh + 8 * s, 8, "right", K.acc);
    // histogram: SDR clips at 1.0, the gain map lifts the highlights above it
    const hx = W * 0.66, hw = W * 0.31, hb = fy + fh, ceil = fy + fh * 0.42, n = 18, lift = u < 0.06 ? 0 : 0.5 - 0.5 * Math.cos(((u - 0.06) / 0.94) * TAU);
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), v = 0.25 + 0.55 * Math.exp(-Math.pow((t - 0.4) / 0.25, 2)), hl = t > 0.75 ? (t - 0.75) / 0.25 : 0;
      const hgt = (hb - ceil) * v + hl * (hb - fy) * 0.55 * (0.35 + 0.65 * (1 - lift)), x = hx + (hw / n) * i, w = (hw / n) * 0.7;
      g.globalAlpha = hl ? 0.85 : 0.45; g.fillStyle = hl ? K.acc : K.ink; g.fillRect(x, hb - hgt, w, hgt);
    }
    g.globalAlpha = 1; g.setLineDash([3 * s, 3 * s]); line(K, [[hx - 2 * s, ceil], [hx + hw, ceil]]); g.setLineDash([]); mono(K, "1.0", hx - 5 * s, ceil, 8, "right");
  },
  /* heavy equipment from above, two buffer zones; a tagged worker walks in, the critical zone trips
     the machine's own E-stop, the boom stops swinging, then the worker walks out and it resets */
  halo(K) {
    const { g, W, H, s, u } = K;
    const cx = W * 0.64, cy = H * 0.52, R2 = Math.min(H * 0.27, W * 0.12), R1 = Math.min(H * 0.46, W * 0.22);
    const x0 = W * 0.06, x1 = cx - R2 * 0.55;
    const walk = u < 0.08 ? 0 : u < 0.5 ? ease(seg(u, 0.08, 0.5)) : u < 0.72 ? 1 : 1 - ease(seg(u, 0.72, 0.95));
    const tx = x0 + (x1 - x0) * walk, ty = cy + H * 0.06, d = Math.hypot(cx - tx, cy - ty);
    const warn = d < R1, crit = d < R2;
    // the zones
    g.setLineDash([3 * s, 4 * s]);
    g.beginPath(); g.arc(cx, cy, R1, 0, TAU); g.strokeStyle = warn ? K.acc : K.ink; g.globalAlpha = warn ? 0.9 : 0.4; g.stroke();
    g.setLineDash([]);
    g.beginPath(); g.arc(cx, cy, R2, 0, TAU); g.strokeStyle = crit ? K.acc : K.ink; g.globalAlpha = crit ? 1 : 0.55; g.stroke();
    if (crit) { g.globalAlpha = 0.12; g.fillStyle = K.acc; g.fill(); }
    g.globalAlpha = 1; g.strokeStyle = K.ink;
    // the machine: tracked body, cab, and a boom that swings while it runs
    const stopAt = 0.5, swing = (v) => 0.35 * Math.sin(v * TAU);
    const ang = -0.6 + (crit ? swing(stopAt) : swing(u));
    const bw = R2 * 0.9, bh = R2 * 0.62;
    rrect(g, cx - bw / 2, cy - bh / 2, bw, bh, 3 * s); g.lineWidth = K.lw; g.stroke();
    g.globalAlpha = 0.35; g.fillRect(cx - bw / 2, cy - bh / 2 - 3 * s, bw, 3 * s); g.fillRect(cx - bw / 2, cy + bh / 2, bw, 3 * s); g.globalAlpha = 1;
    g.save(); g.translate(cx, cy); g.rotate(ang);
    rrect(g, -bh * 0.3, -bh * 0.3, bh * 0.6, bh * 0.6, 2 * s); g.stroke();
    line(K, [[bh * 0.3, 0], [R1 * 0.82, 0]]); line(K, [[R1 * 0.82, -4 * s], [R1 * 0.82, 4 * s]]);
    g.restore();
    // the worker's hard hat, with its UWB tag
    g.beginPath(); g.arc(tx, ty, 5 * s, Math.PI, 0); g.closePath(); g.lineWidth = K.lw; g.strokeStyle = K.ink; g.stroke();
    line(K, [[tx - 7 * s, ty], [tx + 7 * s, ty]]);
    dot(K, tx, ty - 2.2 * s, 1.4 * s, warn ? K.acc : K.ink);
    // the E-stop, latched while anyone is inside the critical zone
    const ex = W * 0.94, ey = H * 0.2, er = 7 * s;
    g.beginPath(); for (let k = 0; k < 8; k++) { const a = Math.PI / 8 + (k * TAU) / 8; g.lineTo(ex + er * Math.cos(a), ey + er * Math.sin(a)); } g.closePath();
    if (crit) { g.fillStyle = K.acc; g.fill(); }
    g.strokeStyle = crit ? K.acc : K.ink; g.stroke();
    mono(K, crit ? "STOP" : "RUN", ex - er - 5 * s, ey, 8, "right", crit ? K.acc : K.ink);
  },

  /* side view of an air-cooled exchanger bay: fins below, frame beams above; the platform rolls along
     the beams on flanged wheels, and its load goes into the beams, never the louvers */
  modustep(K) {
    const { g, W, H, s, u } = K;
    const beamY = H * 0.6, finTop = H * 0.68, finBot = H * 0.92, x0 = W * 0.04, x1 = W * 0.96;
    // the fin bank (louvers), untouched
    g.globalAlpha = 0.4; g.lineWidth = K.lw * 0.8; g.beginPath();
    for (let x = x0; x < x1; x += 5 * s) { g.moveTo(x, finTop); g.lineTo(x + 3 * s, finBot); }
    g.stroke(); g.globalAlpha = 1; g.lineWidth = K.lw;
    g.strokeRect(x0, finTop, x1 - x0, finBot - finTop);
    // the frame beams the platform rides on
    g.lineWidth = K.lw * 1.6; line(K, [[x0, beamY], [x1, beamY]]); g.lineWidth = K.lw;
    for (let x = x0; x <= x1; x += (x1 - x0) / 6) line(K, [[x, beamY], [x, finTop]]);
    // the platform: deck, guard rail, two flanged wheels, a stair module on its left end
    const travel = 0.5 - 0.5 * Math.cos(u * TAU), pw = W * 0.3, px = x0 + W * 0.08 + (x1 - x0 - pw - W * 0.12) * travel;
    const deckY = beamY - H * 0.16, wr = Math.max(3 * s, H * 0.045);
    g.lineWidth = K.lw * 1.2; g.strokeRect(px, deckY, pw, H * 0.05); g.lineWidth = K.lw;
    line(K, [[px, deckY], [px, deckY - H * 0.22]]); line(K, [[px + pw, deckY], [px + pw, deckY - H * 0.22]]);
    line(K, [[px, deckY - H * 0.22], [px + pw, deckY - H * 0.22]]); line(K, [[px, deckY - H * 0.11], [px + pw, deckY - H * 0.11]]);
    for (const wx of [px + pw * 0.18, px + pw * 0.82]) {
      line(K, [[wx, deckY + H * 0.05], [wx, beamY - wr]]);
      g.beginPath(); g.arc(wx, beamY - wr, wr, 0, TAU); g.stroke();
      g.beginPath(); g.arc(wx, beamY - wr, wr * 1.35, Math.PI * 0.15, Math.PI * 0.85); g.stroke(); // the flange
    }
    // stairs, stepping down from the left end
    for (let k = 0; k < 4; k++) { const sx = px - (k + 1) * W * 0.022, sy = deckY + (k + 1) * (beamY - deckY) / 4.5; line(K, [[sx, sy], [sx + W * 0.022, sy]]); line(K, [[sx + W * 0.022, sy], [sx + W * 0.022, sy - (beamY - deckY) / 4.5]]); }
    // the load path: down through the wheels into the beams
    g.strokeStyle = K.acc; g.lineWidth = K.lw * 1.3;
    for (const wx of [px + pw * 0.18, px + pw * 0.82]) { const y0 = deckY - H * 0.1, y1 = beamY - 2 * s; line(K, [[wx, y0], [wx, y1]]); line(K, [[wx, y1], [wx - 3 * s, y1 - 5 * s]]); line(K, [[wx, y1], [wx + 3 * s, y1 - 5 * s]]); }
    mono(K, "LOAD TO BEAMS", x1, H * 0.1, 8, "right", K.acc);
  },

  /* a vapour dome on T-s axes with cited data points; a query snaps to the curve with its source,
     and one outside every source's range comes back as "no data" instead of a guess */
  chemdata(K) {
    const { g, W, H, s, u } = K;
    const x0 = W * 0.06, x1 = W * 0.7, yb = H * 0.88, yt = H * 0.1;
    const X = (t) => x0 + (x1 - x0) * t, Y = (v) => yb - (yb - yt) * v;
    const dome = (t) => Math.pow(Math.max(0, 1 - Math.pow((t - 0.5) / 0.42, 2)), 0.62) * 0.78; // saturation curve
    g.globalAlpha = 0.4; line(K, [[x0, yb], [x1 + W * 0.04, yb]]); line(K, [[x0, yb], [x0, yt - 4 * s]]); g.globalAlpha = 1;
    mono(K, "T", x0 - 2 * s, yt - 6 * s, 8, "right"); mono(K, "s", x1 + W * 0.04, yb + 7 * s, 8, "right");
    line(K, Array.from({ length: 121 }, (_, i) => { const t = 0.08 + (0.84 * i) / 120; return [X(t), Y(dome(t))]; }));
    dot(K, X(0.5), Y(dome(0.5)), 2.2 * s); // critical point
    // cited points along both branches
    [0.14, 0.24, 0.36, 0.64, 0.76, 0.86].forEach((t) => { g.beginPath(); g.arc(X(t), Y(dome(t)), 2.2 * s, 0, TAU); g.globalAlpha = 0.8; g.stroke(); g.globalAlpha = 1; });
    // query 1: snaps to the curve and shows its source
    const q1 = u < 0.06 ? 1 : ease(seg(u, 0.06, 0.4)), tq = 0.3, from = [X(0.42), Y(0.25)], to = [X(tq), Y(dome(tq))];
    const qx = from[0] + (to[0] - from[0]) * q1, qy = from[1] + (to[1] - from[1]) * q1;
    g.strokeStyle = K.acc; line(K, [[qx - 6 * s, qy], [qx + 6 * s, qy]]); line(K, [[qx, qy - 6 * s], [qx, qy + 6 * s]]);
    if (q1 > 0.98) { dot(K, qx, qy, 2.6 * s, K.acc); line(K, [[qx + 4 * s, qy - 4 * s], [qx + W * 0.06, qy - H * 0.16]]); mono(K, "[3] NIST", qx + W * 0.065, qy - H * 0.16, 8, "left", K.acc); }
    // query 2: outside every range
    const a2 = ease(seg(u, 0.42, 0.55)) * (1 - ease(seg(u, 0.85, 0.97)));
    if (a2 > 0.01) {
      const zx = W * 0.86, zy = H * 0.3; g.globalAlpha = a2; g.strokeStyle = K.ink; g.setLineDash([3 * s, 3 * s]);
      g.strokeRect(zx - W * 0.1, zy - H * 0.11, W * 0.2, H * 0.22); g.setLineDash([]);
      mono(K, "NO DATA", zx, zy - 2 * s, 8, "center"); mono(K, "out of range", zx, zy + 9 * s, 7, "center"); g.globalAlpha = 1;
    }
    // the table it answers from, at rest
    if (a2 < 0.99) { g.fillStyle = K.ink; g.globalAlpha = 1 - a2; for (let i = 0; i < 4; i++) { g.globalAlpha = (1 - a2) * 0.45; g.fillRect(W * 0.78, H * (0.2 + i * 0.16), W * (0.16 - (i % 2) * 0.04), Math.max(2 * s, H * 0.04)); } g.globalAlpha = 1; }
  },

  /* sources flow into a local hub that writes a brief; anything outward waits at an approval gate */
  synth(K) {
    const { g, W, H, s, u } = K;
    const src = ["MAIL", "CAL", "NOTES", "DOCS"].map((l, i) => ({ l, x: W * 0.05, y: H * (0.16 + i * 0.22) }));
    const hub = [W * 0.46, H * 0.52], brief = [W * 0.72, H * 0.66], gate = [W * 0.8, H * 0.2], out = [W * 0.96, H * 0.2];
    const bw = W * 0.1, bh = Math.min(H * 0.14, 14 * s);
    // the lines
    g.globalAlpha = 0.35; src.forEach((p) => line(K, [[p.x + bw, p.y], hub])); line(K, [hub, brief]); line(K, [hub, gate]); line(K, [gate, out]); g.globalAlpha = 1;
    // sources
    src.forEach((p) => { rrect(g, p.x, p.y - bh / 2, bw, bh, 3 * s); g.lineWidth = K.lw; g.stroke(); mono(K, p.l, p.x + bw / 2, p.y + 0.5 * s, 7, "center"); });
    // the hub: local models
    g.beginPath(); g.arc(hub[0], hub[1], H * 0.13, 0, TAU); g.stroke(); g.beginPath(); g.arc(hub[0], hub[1], H * 0.07, 0, TAU); g.globalAlpha = 0.25; g.fillStyle = K.ink; g.fill(); g.globalAlpha = 1;
    mono(K, "LOCAL", hub[0], hub[1] + H * 0.21, 7, "center");
    // the brief
    g.strokeRect(brief[0] - W * 0.04, brief[1] - H * 0.14, W * 0.08, H * 0.28);
    for (let i = 0; i < 4; i++) { g.globalAlpha = 0.5; g.fillRect(brief[0] - W * 0.03, brief[1] - H * 0.08 + i * H * 0.055, W * (0.06 - (i === 3 ? 0.025 : 0)), Math.max(1.5 * s, H * 0.02)); }
    g.globalAlpha = 1;
    // data flowing in, on a loop
    const flow = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    if (u > 0) src.forEach((p, i) => { const t = ((u * 2 + i * 0.25) % 1); const q = flow([p.x + bw, p.y], hub, ease(t)); dot(K, q[0], q[1], 1.6 * s); });
    if (u > 0) { const q = flow(hub, brief, ease((u * 2) % 1)); dot(K, q[0], q[1], 1.6 * s); }
    // the outward act: waits at the gate until approved
    const approved = u === 0 || u > 0.72, t1 = u === 0 ? 1 : seg(u, 0.1, 0.45), t2 = seg(u, 0.72, 0.92);
    const gx = gate[0];
    g.lineWidth = K.lw * 1.4; g.strokeStyle = approved ? K.ink : K.acc;
    line(K, [[gx - 5 * s, gate[1] - H * 0.12], [gx + 5 * s, gate[1] - H * 0.12]]);
    if (approved) { line(K, [[gx, gate[1] - H * 0.12], [gx, gate[1] - H * 0.04]]); g.strokeStyle = K.ink; line(K, [[gx - 5 * s, gate[1] + 2 * s], [gx - 1.5 * s, gate[1] + 5.5 * s], [gx + 6 * s, gate[1] - 3 * s]]); }
    else line(K, [[gx, gate[1] - H * 0.12], [gx, gate[1] + H * 0.12]]);
    g.lineWidth = K.lw;
    mono(K, approved ? "APPROVED" : "WAITS FOR YES", gx, gate[1] + H * 0.22, 7, "center", approved ? K.ink : K.acc);
    if (u > 0 && u < 0.97) { const q = u < 0.72 ? flow(hub, [gx - 4 * s, gate[1]], ease(t1)) : flow([gx, gate[1]], out, ease(t2)); dot(K, q[0], q[1], 2.2 * s, K.acc); }
  },
};
