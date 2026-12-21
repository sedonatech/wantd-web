// Her list as a carousel for TikTok and Instagram (SED-786, Agathe
// 16 Dec 2026), as on the iPhone (WANTD/Carousel): 1080 x 1350 pictures, a
// first page with every photo edge to edge and not a word of them, then a
// page a piece with its shop, its name and its price. Drawn in her browser.
// Read the first time she asks for it (wishes.js, openCarousel).
(function () {
"use strict";

const WIDTH = 1080, HEIGHT = 1350;
// Chosen for her to begin with, and the most the first page can show and stay readable.
const USUAL = 10, MOST = 12;
const WORK_SIDE = 1200;
const INK = "#0e0e0f", SOFT = "#66666b", COBALT = "#0228b2";
const SANS = '-apple-system, system-ui, "Libre Franklin", "Helvetica Neue", Arial, sans-serif';

// ---------------------------------------------------------------------------
// What stands around the piece in a shop's photo (CarouselPhoto.swift): a
// packshot's plain wall can be carried to the edges of any shape, so the
// piece is shown whole.
// ---------------------------------------------------------------------------
function plane(pts) {
  if (pts.length <= 8) return null;
  const n = pts.length; let mx = 0, my = 0, mv = 0;
  for (const p of pts) { mx += p[0]; my += p[1]; mv += p[2]; }
  mx /= n; my /= n; mv /= n;
  let xx = 0, yy = 0, xy = 0, xv = 0, yv = 0;
  for (const p of pts) { const x = p[0] - mx, y = p[1] - my, v = p[2] - mv; xx += x * x; yy += y * y; xy += x * y; xv += x * v; yv += y * v; }
  const det = xx * yy - xy * xy;
  if (Math.abs(det) <= 1) return null;
  const b = (xv * yy - yv * xy) / det, c = (yv * xx - xv * xy) / det;
  return [mv - b * mx - c * my, b, c];
}
function groundOf(d, w, h) {
  const none = { color: null, slope: null, box: { x: 0, y: 0, w, h } };
  if (w <= 40 || h <= 40) return none;
  const inset = 3, at = [];
  for (let k = 0; k < 48; k++) {
    const y = inset + Math.floor((h - 1 - 2 * inset) * k / 47), x = inset + Math.floor((w - 1 - 2 * inset) * k / 47);
    at.push([inset, y], [w - 1 - inset, y], [x, inset], [x, h - 1 - inset]);
  }
  const val = (s, k) => d[(s[1] * w + s[0]) * 4 + k];
  const color = [0, 1, 2].map((k) => at.map((s) => val(s, k)).sort((a, b) => a - b)[at.length >> 1]);
  let slope = color.map((c) => [c, 0, 0]);
  const off = (s) => Math.max(...[0, 1, 2].map((k) => Math.abs(val(s, k) - (slope[k][0] + slope[k][1] * s[0] + slope[k][2] * s[1]))));
  for (const reach of [16, 10, 7]) {
    const near = at.filter((s) => off(s) <= reach);
    if (near.length / at.length < 0.6) break;
    slope = [0, 1, 2].map((k) => plane(near.map((s) => [s[0], s[1], val(s, k)])) || slope[k]);
  }
  // Most of the edge on that wall: the rest is the piece leaving the frame.
  if (at.filter((s) => off(s) <= 7).length / at.length < 0.7) return none;
  // Rows and columns that hold the piece, not one stray pixel.
  const rows = new Int32Array(h), cols = new Int32Array(w);
  const [r, g, b] = slope;
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) {
    if (Math.abs(d[i] - (r[0] + r[1] * x + r[2] * y)) > 10 || Math.abs(d[i + 1] - (g[0] + g[1] * x + g[2] * y)) > 10 || Math.abs(d[i + 2] - (b[0] + b[1] * x + b[2] * y)) > 10) { rows[y]++; cols[x]++; }
  }
  const first = (a) => a.findIndex((n) => n > 2);
  const last = (a) => { for (let i = a.length - 1; i >= 0; i--) if (a[i] > 2) return i; return -1; };
  const top = first(rows), bottom = last(rows), left = first(cols), right = last(cols);
  if (top < 0 || left < 0 || right - left <= 8 || bottom - top <= 8) return none;
  return { color, slope, box: { x: left, y: top, w: right - left + 1, h: bottom - top + 1 } };
}
/// The part of a packshot that holds the piece, its wall taken back to one
/// even colour so it joins the page's without a seam; nothing of the piece is
/// judged or removed.
function evened(d, w, h, ground) {
  if (!ground.color) return null;
  const b = ground.box, pad = Math.max(4, Math.floor(Math.max(b.w, b.h) / 40));
  const x0 = Math.max(0, b.x - pad), y0 = Math.max(0, b.y - pad), x1 = Math.min(w, b.x + b.w + pad) - 1, y1 = Math.min(h, b.y + b.h + pad) - 1;
  const ow = x1 - x0 + 1, oh = y1 - y0 + 1;
  const out = new ImageData(ow, oh), o = out.data, wall = ground.color, s = ground.slope, here = [0, 0, 0];
  for (let y = y0, j = 0; y <= y1; y++) for (let x = x0; x <= x1; x++, j += 4) {
    const i = (y * w + x) * 4; let far = 0;
    for (let k = 0; k < 3; k++) { here[k] = s[k][0] + s[k][1] * x + s[k][2] * y; const f = Math.abs(d[i + k] - here[k]); if (f > far) far = f; }
    // What is close to the wall moves with it, so a white shirt on a pale
    // wall stays white; the piece's own colours do not move. The margin
    // around the piece fades into the wall: a soft shadow never ends in a
    // straight line.
    const follow = 1 - Math.min(1, far / 60), edge = Math.min(x - x0, x1 - x, y - y0, y1 - y);
    const keep = edge < pad && far < 60 ? edge / pad : 1;
    for (let k = 0; k < 3; k++) o[j + k] = wall[k] + (d[i + k] + (wall[k] - here[k]) * follow - wall[k]) * keep;
    o[j + 3] = 255;
  }
  const c = canvas(ow, oh); c.getContext("2d").putImageData(out, 0, 0);
  return c;
}

// ---------------------------------------------------------------------------
// The first page (Packing): among thousands of ways to slice it, the one that
// keeps each photo closest to its own shape and all of like size. Always the
// same page for the same pieces, the same as on the iPhone.
// ---------------------------------------------------------------------------
const M64 = (1n << 64n) - 1n;
function packing(aspects, W, H) {
  const n = aspects.length;
  let seed = (0x9E3779B97F4A7C15n + BigInt(n)) & M64;
  const random = (k) => { seed ^= (seed << 13n) & M64; seed ^= seed >> 7n; seed ^= (seed << 17n) & M64; return Number(seed % BigInt(k)); };
  // A node: { a } its shape, and either i (a photo) or p, q and side.
  const build = (ids, from, to) => {
    if (to - from === 1) return { i: ids[from], a: aspects[ids[from]] };
    const at = from + 1 + random(to - from - 1), p = build(ids, from, at), q = build(ids, at, to), side = random(2) === 0;
    return { p, q, side, a: side ? p.a + q.a : 1 / (1 / p.a + 1 / q.a) };
  };
  const place = (t, x, y, w, h, out) => {
    if (t.p === undefined) { out[t.i] = { x, y, w, h }; return out; }
    if (t.side) { const wp = w * t.p.a / (t.p.a + t.q.a); place(t.p, x, y, wp, h, out); place(t.q, x + wp, y, w - wp, h, out); }
    else { const hp = h * (1 / t.p.a) / (1 / t.p.a + 1 / t.q.a); place(t.p, x, y, w, hp, out); place(t.q, x, y + hp, w, h - hp, out); }
    return out;
  };
  const order = aspects.map((_, i) => i), target = W / H;
  let best = null, least = Infinity;
  for (let round = n === 1 ? 1 : n < 8 ? 3000 : 9000; round > 0; round--) {
    for (let i = n - 1; i > 0; i--) { const j = random(i + 1), t = order[i]; order[i] = order[j]; order[j] = t; }
    const tree = build(order, 0, n);
    const sizes = place(tree, 0, 0, tree.a, 1, []).map((c) => Math.sqrt(c.w * c.h));
    const cost = Math.abs(Math.log(tree.a / target)) * 2.4 + Math.log(Math.max(...sizes) / Math.min(...sizes)) * 0.8;
    if (cost < least) { least = cost; best = tree; }
  }
  return place(best, 0, 0, W, H, []);
}

// ---------------------------------------------------------------------------
// The pages (CarouselRenderer).
// ---------------------------------------------------------------------------
function canvas(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
function page(body) {
  const c = canvas(WIDTH, HEIGHT), g = c.getContext("2d");
  g.imageSmoothingQuality = "high"; g.fillStyle = "#fff"; g.fillRect(0, 0, WIDTH, HEIGHT); g.textBaseline = "alphabetic";
  body(g);
  return c;
}
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
/// The shape a photo is happiest in: a packshot takes any near the piece's, a scene keeps its own.
const shapeOf = (p) => (p.shot ? clamp(p.shot.width / p.shot.height, 0.72, 1.35) : clamp(p.photo.width / p.photo.height, 0.66, 1.5));
function photo(g, p, x, y, w, h) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  const P = p.photo;
  if (p.shot) {
    g.fillStyle = "rgb(" + p.ground.color.join(",") + ")"; g.fillRect(x, y, w, h);
    // A piece the shop's photo itself cuts off stays against that edge:
    // trousers never hang in the air.
    const b = p.ground.box, pad = Math.min(w, h) * 0.08, sw = p.shot.width, sh = p.shot.height;
    const top = b.y < P.height * 0.01, bottom = b.y + b.h > P.height * 0.99, left = b.x < P.width * 0.01, right = b.x + b.w > P.width * 0.99;
    const rx = x + (left ? 0 : pad), ry = y + (top ? 0 : pad), rw = w - (left ? 0 : pad) - (right ? 0 : pad), rh = h - (top ? 0 : pad) - (bottom ? 0 : pad);
    let s = Math.min(rw / sw, rh / sh);
    if (left && right) s = Math.max(s, w / sw);
    if (top && bottom) s = Math.max(s, h / sh);
    const dw = sw * s, dh = sh * s;
    const dx = left && !right ? x : right && !left ? x + w - dw : rx + (rw - dw) / 2;
    const dy = top && !bottom ? y : bottom && !top ? y + h - dh : top ? y : ry + (rh - dh) / 2;
    g.drawImage(p.shot, dx, dy, dw, dh);
  } else {
    // A scene fills its place; a very tall or very wide one is shown whole
    // rather than cut in two. Faces sit high: less is taken from the top.
    const own = P.width / P.height, shape = w / h;
    const s = Math.min(own / shape, shape / own) >= 0.62 ? Math.max(w / P.width, h / P.height) : Math.min(w / P.width, h / P.height);
    const dw = P.width * s, dh = P.height * s;
    g.drawImage(P, x + (w - dw) / 2, dh > h ? y - (dh - h) * 0.25 : y + (h - dh) / 2, dw, dh);
  }
  g.restore();
}
function sign(g, handle) {
  g.fillStyle = COBALT; g.font = "600 36px " + SANS; spaced(g, "-0.7px"); g.textAlign = "left"; g.fillText("Wantd.", 56, 1294); spaced(g, "0px");
  g.fillStyle = SOFT; g.font = "400 32px " + SANS; g.textAlign = "right"; g.fillText("@" + handle, WIDTH - 56, 1293); g.textAlign = "left";
}
function spaced(g, v) { if ("letterSpacing" in g) g.letterSpacing = v; }
function cut(g, text, room) {
  if (g.measureText(text).width <= room) return text;
  const letters = Array.from(text);
  let lo = 0, hi = letters.length;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (g.measureText(letters.slice(0, mid).join("").trimEnd() + "…").width <= room) lo = mid; else hi = mid - 1; }
  return letters.slice(0, lo).join("").trimEnd() + "…";
}
function words(g, p, y) {
  const base = y + 36; let room = WIDTH - 112;
  g.fillStyle = INK;
  if (p.price) { g.font = "400 36px " + SANS; g.textAlign = "right"; g.fillText(p.price, WIDTH - 56, base); g.textAlign = "left"; room -= g.measureText(p.price).width + 40; }
  g.font = "600 36px " + SANS; spaced(g, "-0.5px");
  const brand = cut(g, p.brand, room), used = g.measureText(brand).width;
  g.fillText(brand, 56, base);
  g.font = "400 36px " + SANS; spaced(g, "-0.3px");
  if (p.name && brand === p.brand) { const gap = brand ? g.measureText(" ").width : 0; g.fillText(cut(g, p.name, room - used - gap), 56 + used + gap, base); }
  spaced(g, "0px");
}
const firstPage = (pieces, handle) => page((g) => {
  const room = 1210, gap = 3;
  packing(pieces.map(shapeOf), WIDTH, room).forEach((c, i) => {
    const l = c.x > 1 ? gap : 0, r = c.x + c.w < WIDTH - 1 ? gap : 0, t = c.y > 1 ? gap : 0, b = c.y + c.h < room - 1 ? gap : 0;
    photo(g, pieces[i], c.x + l, c.y + t, c.w - l - r, c.h - t - b);
  });
  sign(g, handle);
});
const piecePage = (p, handle) => page((g) => { photo(g, p, 0, 0, WIDTH, 1140); words(g, p, 1174); sign(g, handle); });

// ---------------------------------------------------------------------------
// A piece's photo, read so it can be drawn: the shop's own when it lets a
// page read it, else the one this very site hands for the piece's link
// (/i/<id>/photo.jpg, wantd-share). Her own picture is never replaced by the
// shop's.
// ---------------------------------------------------------------------------
async function bitmap(url) {
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 9000);
  try {
    const r = await fetch(url, { mode: "cors", credentials: "omit", referrerPolicy: "no-referrer", signal: stop.signal });
    if (!r.ok) return null;
    const blob = await r.blob();
    if (blob.size < 2000) return null;
    const img = await createImageBitmap(blob);
    return img.width > 40 && img.height > 40 ? img : null;
  } catch (e) { return null; } finally { clearTimeout(timer); }
}
async function read(it) {
  const ours = "/i/" + String(it.id).toLowerCase() + "/photo.jpg";
  const all = photoSources(it).filter((u) => !u.startsWith(WORKER + "/photo/"));
  const urls = it.op ? all.slice(0, it.ia && all[0] === it.ia ? 1 : 0).concat(ours) : all.slice(0, 1).concat(ours, all.slice(1, 4));
  let img = null;
  for (const u of urls) { img = await bitmap(u); if (img) break; }
  if (!img) return null;
  const s = Math.min(1, WORK_SIDE / Math.max(img.width, img.height)), w = Math.max(1, Math.floor(img.width * s)), h = Math.max(1, Math.floor(img.height * s));
  const c = canvas(w, h), g = c.getContext("2d", { willReadFrequently: true });
  // A transparent packshot stands on white, as the shop shows it.
  g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.imageSmoothingQuality = "high"; g.drawImage(img, 0, 0, w, h); if (img.close) img.close();
  const d = g.getImageData(0, 0, w, h).data, ground = groundOf(d, w, h);
  let host = ""; try { host = new URL(it.u).hostname; } catch (e) {}
  // A shop known by its address is written without its "www2.".
  return { id: it.id, brand: String(it.b || it.s || host).replace(/^www\d*\./, ""), name: it.n || "", price: priceOf(it), photo: c, ground, shot: evened(d, w, h, ground) };
}

// ---------------------------------------------------------------------------
// The story (StoryBoardCard): her name, six pieces, the address and its code.
// ---------------------------------------------------------------------------
/// A QR code for a short address (ISO/IEC 18004: bytes, level M, versions 1
/// to 6), as the app draws it. Rows of dark squares, null when too long.
const QR = [[10, 1, 16], [16, 1, 28], [26, 1, 44], [18, 2, 32], [24, 2, 43], [16, 4, 27]];
function qrCode(text) {
  const bytes = [...new TextEncoder().encode(text)], v = QR.findIndex(([, blocks, data]) => bytes.length + 2 <= blocks * data);
  if (v < 0) return null;
  const [ecc, blocks, data] = QR[v], total = blocks * data, bits = [];
  const put = (value, n) => { for (let i = n - 1; i >= 0; i--) bits.push((value >> i) & 1); };
  put(4, 4); put(bytes.length, 8); bytes.forEach((b) => put(b, 8)); put(0, Math.min(4, total * 8 - bits.length));
  while (bits.length % 8) bits.push(0);
  for (let pad = 0xEC; bits.length < total * 8; pad ^= 0xEC ^ 0x11) put(pad, 8);
  const all = Array.from({ length: total }, (_, i) => bits.slice(i * 8, i * 8 + 8).reduce((a, b) => (a << 1) | b, 0));
  const times = (a, b) => { let z = 0; for (let i = 7; i >= 0; i--) z = ((z << 1) ^ ((z >>> 7) * 0x11D)) ^ (((b >>> i) & 1) * a); return z; };
  const div = new Array(ecc).fill(0); div[ecc - 1] = 1;
  for (let k = 0, root = 1; k < ecc; k++) { for (let j = 0; j < ecc; j++) div[j] = times(div[j], root) ^ (j + 1 < ecc ? div[j + 1] : 0); root = times(root, 2); }
  const rest = (d) => { const out = new Array(ecc).fill(0); for (const b of d) { const f = b ^ out.shift(); out.push(0); for (let i = 0; i < ecc; i++) out[i] ^= times(div[i], f); } return out; };
  const parts = Array.from({ length: blocks }, (_, i) => all.slice(i * data, (i + 1) * data)), checks = parts.map(rest), stream = [];
  for (let i = 0; i < data; i++) parts.forEach((p) => stream.push(p[i]));
  for (let i = 0; i < ecc; i++) checks.forEach((p) => stream.push(p[i]));
  const size = 21 + 4 * v, grid = () => Array.from({ length: size }, () => new Array(size).fill(false)), fixed = grid(), base = grid();
  const set = (x, y, dark) => { base[y][x] = dark; fixed[y][x] = true; };
  for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [size - 4, 3], [3, size - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
    const x = cx + dx, y = cy + dy, far = Math.max(Math.abs(dx), Math.abs(dy));
    if (x >= 0 && x < size && y >= 0 && y < size) set(x, y, far !== 2 && far !== 4);
  }
  if (v > 0) for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(size - 7 + dx, size - 7 + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  const format = (g, mask, reserve) => {
    let rem = mask; for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    const f = ((mask << 10) | rem) ^ 0x5412, at = (x, y, i) => { g[y][x] = ((f >>> i) & 1) === 1; if (reserve) fixed[y][x] = true; };
    for (let i = 0; i <= 5; i++) at(8, i, i);
    at(8, 7, 6); at(8, 8, 7); at(7, 8, 8);
    for (let i = 9; i <= 14; i++) at(14 - i, 8, i);
    for (let i = 0; i <= 7; i++) at(size - 1 - i, 8, i);
    for (let i = 8; i <= 14; i++) at(8, size - 15 + i, i);
    g[size - 8][8] = true; if (reserve) fixed[size - 8][8] = true;
  };
  format(base, 0, true);
  let n = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < size; step++) for (let j = 0; j < 2; j++) {
      const x = right - j, y = ((right + 1) & 2) === 0 ? size - 1 - step : step;
      if (!fixed[y][x] && n < stream.length * 8) { base[y][x] = ((stream[n >>> 3] >>> (7 - (n & 7))) & 1) === 1; n++; }
    }
  }
  const masks = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x) => x % 3 === 0, (x, y) => (x + y) % 3 === 0, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
    (x, y) => (x * y) % 2 + (x * y) % 3 === 0, (x, y) => ((x * y) % 2 + (x * y) % 3) % 2 === 0, (x, y) => ((x + y) % 2 + (x * y) % 3) % 2 === 0];
  // How hard a camera finds it: long runs, full squares, shapes like the corners, too much of one tone.
  const CORNER = [1, 0, 1, 1, 1, 0, 1];
  const penalty = (g) => {
    let p = 0;
    for (let turn = 0; turn < 2; turn++) for (let a = 0; a < size; a++) {
      const line = Array.from({ length: size }, (_, b) => (turn ? g[b][a] : g[a][b]));
      for (let i = 1, run = 1; i <= size; i++) { if (i < size && line[i] === line[i - 1]) run++; else { if (run >= 5) p += run - 2; run = 1; } }
      for (let i = 0; i <= size - 7; i++) if (CORNER.every((c, k) => line[i + k] === !!c)) {
        const light = (from, to) => { for (let k = from; k < to; k++) if (line[k]) return false; return true; };
        if (light(Math.max(0, i - 4), i)) p += 40;
        if (light(i + 7, i + 11)) p += 40;
      }
    }
    for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) if (g[y][x] === g[y][x + 1] && g[y][x] === g[y + 1][x] && g[y][x] === g[y + 1][x + 1]) p += 3;
    const dark = g.reduce((s, r) => s + r.filter(Boolean).length, 0);
    return p + Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
  };
  let best = null, least = Infinity;
  masks.forEach((m, k) => {
    const g = base.map((r, y) => r.map((d, x) => d !== (!fixed[y][x] && m(x, y)))); format(g, k, false);
    const p = penalty(g); if (p < least) { least = p; best = g; }
  });
  return best;
}
const SERIF = 'ui-serif, "Newsreader", "New York", Georgia, serif';
/// 620 by 1100, twice as dense, measure for measure the app's card.
async function storyCard(items, who) {
  const c = canvas(1240, 2200), g = c.getContext("2d"); g.scale(2, 2); g.imageSmoothingQuality = "high";
  g.fillStyle = "#FAFAFB"; g.fillRect(0, 0, 620, 1100); g.textBaseline = "alphabetic";
  try { await document.fonts.load('italic 300 44px Newsreader'); } catch (e) {}
  g.fillStyle = INK; g.font = "italic 300 44px " + SERIF; g.fillText(cut(g, who.name, 528), 46, 106);
  g.fillStyle = SOFT; g.font = "300 17px " + SANS; g.fillText(cut(g, "@" + who.handle + " · " + who.wants, 528), 46, 137);
  // Six pictures that can be had, in her own order.
  const photos = [];
  for (let i = 0; i < items.length && photos.length < 6; i += 6) photos.push(...(await Promise.all(items.slice(i, i + 6).map((it) => read(it).catch(() => null)))).filter(Boolean));
  const shown = photos.slice(0, 6), rows = Math.ceil(shown.length / 2), top = 163 + Math.max(0, (790 - rows * 238 + 12) / 2);
  shown.forEach((p, i) => {
    const x = 46 + (i % 2) * 270, y = top + Math.floor(i / 2) * 238, w = 258, h = 226, P = p.photo, s = Math.max(w / P.width, h / P.height);
    g.save(); g.beginPath(); g.roundRect(x, y, w, h, 18); g.clip(); g.fillStyle = "#fff"; g.fillRect(x, y, w, h);
    g.drawImage(P, x + (w - P.width * s) / 2, y + (h - P.height * s) / 2, P.width * s, P.height * s); g.restore();
  });
  const address = "wantd.sedonatech.uk/@" + who.handle;
  g.fillStyle = COBALT; g.font = "600 30px " + SANS; spaced(g, "-0.5px"); g.fillText("Wantd.", 46, 1018); spaced(g, "0px");
  g.fillStyle = SOFT; g.font = "300 12px " + SANS; g.fillText(cut(g, address, 430), 46, 1042);
  const code = qrCode("https://" + address);
  if (code) {
    g.save(); g.beginPath(); g.roundRect(490, 960, 84, 84, 8); g.clip(); g.fillStyle = "#fff"; g.fillRect(490, 960, 84, 84);
    // Whole pixels, or a camera sees seams between the squares.
    const n = code.length + 2, px = Math.floor(168 / n), off = (168 - px * code.length) / 2; g.scale(0.5, 0.5); g.fillStyle = "#000";
    code.forEach((r, y) => r.forEach((d, x) => { if (d) g.fillRect(980 + off + x * px, 1920 + off + y * px, px, px); })); g.restore();
  }
  return c;
}

// ---------------------------------------------------------------------------
// The sheet (CarouselSheet): the pictures, which pieces, and Share.
// ---------------------------------------------------------------------------
const jpeg = (c) => new Promise((done) => c.toBlob(done, "image/jpeg", 0.93));
window.WantdCarousel = {
  qrCode,
  /// Drawn when she asks; a phone hands it to its share sheet, a computer
  /// keeps it among her downloads.
  async story(button, items, who) {
    if (button.disabled) return; button.disabled = true;
    try {
      const file = new File([await jpeg(await storyCard(items, who))], "Wantd.jpg", { type: "image/jpeg" });
      button.disabled = false;
      if (navigator.canShare && matchMedia("(pointer: coarse)").matches && navigator.canShare({ files: [file] })) {
        // The tap may be spent by the time the picture is drawn: the next one passes it on.
        try { await navigator.share({ files: [file] }); return; } catch (e) { if (e && e.name === "AbortError") return; }
      }
      const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    } catch (e) { button.disabled = false; console.log("story", e); }
  },
  build(panel, items, handle, kit) {
    const { el, W, bar } = kit;
    panel.classList.add("carousel");
    const pager = el("div", "cpager"), strip = el("div", "cstrip");
    const ready = new Map(), missing = new Set();
    let chosen = items.slice(0, USUAL).map((it) => it.id), files = [], turn = 0;

    // A phone hands the pictures to its own share sheet (TikTok, Instagram,
    // Photos); a computer that cannot, keeps them among her downloads.
    const test = new File([new Blob([new Uint8Array(1)], { type: "image/jpeg" })], "Wantd 1.jpg", { type: "image/jpeg" });
    const shares = !!(navigator.canShare && matchMedia("(pointer: coarse)").matches && navigator.canShare({ files: [test] }));
    const act = bar(shares ? W.share : W.save, async () => {
      if (!files.length) return;
      if (shares) { try { await navigator.share({ files }); } catch (e) {} return; }
      for (const f of files) {
        const a = el("a"); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 60000);
        await new Promise((r) => setTimeout(r, 250));
      }
    });
    act.classList.add("cact");
    panel.append(pager, strip, act);

    const thumbs = new Map();
    for (const it of items) {
      const b = el("button", "cthumb"); b.type = "button"; b.setAttribute("aria-label", it.n || "");
      const src = photoSources(it); const img = el("img"); img.alt = ""; img.loading = "lazy"; img.referrerPolicy = "no-referrer";
      let k = 0; img.onerror = () => { k += 1; if (k < src.length) img.src = src[k]; else img.remove(); };
      if (src.length) { img.src = src[0]; b.appendChild(img); }
      b.insertAdjacentHTML("beforeend", '<span class="ctick"><svg viewBox="0 0 12 12"><path d="M2.6 6.4 5 8.8 9.6 3.6"/></svg></span>');
      b.addEventListener("click", () => {
        const set = new Set(chosen);
        if (!set.delete(it.id)) set.add(it.id);
        // The pieces stay in her list's own order, whatever order she taps.
        chosen = items.map((x) => x.id).filter((id) => set.has(id));
        marks(); draw();
      });
      thumbs.set(it.id, b); strip.appendChild(b);
    }
    const marks = () => {
      for (const [id, b] of thumbs) {
        const on = chosen.includes(id), shut = missing.has(id) || (!on && chosen.length >= MOST) || (on && chosen.length === 1);
        b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); b.disabled = shut; b.classList.toggle("dim", !on && shut);
      }
    };
    const wait = () => { pager.innerHTML = ""; const b = el("div", "cpage cwait"); b.innerHTML = '<span class="cspin"></span>'; pager.appendChild(b); };

    async function draw() {
      const mine = ++turn; act.disabled = true;
      const want = items.filter((it) => chosen.includes(it.id) && !ready.has(it.id) && !missing.has(it.id));
      await Promise.all(want.map(async (it) => { let p = null; try { p = await read(it); } catch (e) {} if (p) ready.set(it.id, p); else missing.add(it.id); }));
      if (mine !== turn || !panel.contains(pager)) return;
      // A photo that cannot be had leaves the choice, the next piece comes in.
      const lost = chosen.filter((id) => missing.has(id));
      if (lost.length) {
        const set = new Set(chosen.filter((id) => !missing.has(id)));
        for (const it of items) { if (set.size >= Math.min(MOST, chosen.length)) break; if (!missing.has(it.id)) set.add(it.id); }
        chosen = items.map((x) => x.id).filter((id) => set.has(id));
        marks();
        if (chosen.length) return draw();
        pager.innerHTML = ""; return;
      }
      const pieces = chosen.map((id) => ready.get(id));
      const pages = [];
      // One piece alone is its own page.
      if (pieces.length > 1) pages.push(firstPage(pieces, handle));
      for (const p of pieces) { pages.push(piecePage(p, handle)); await new Promise((r) => setTimeout(r)); if (mine !== turn) return; }
      const blobs = await Promise.all(pages.map(jpeg));
      if (mine !== turn || !panel.contains(pager)) return;
      files = blobs.map((b, i) => new File([b], "Wantd " + (i + 1) + ".jpg", { type: "image/jpeg" }));
      const left = pager.scrollLeft;
      pager.replaceChildren(...pages.map((c) => { c.className = "cpage"; return c; }));
      pager.scrollLeft = left;
      act.disabled = false;
    }
    marks(); wait(); draw();
  },
};
})();
