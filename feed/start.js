// Tap what you love, on the web (SED-1139, Agathe, 25 December 2026: "Oui,
// piste 1", "Oui, une fois"), as the apps' StartPicks and StartLane: she
// touches three photos or more of real pieces, at the entrance right after
// whose pieces she wants to see, once for a member already in; never a style
// word, nothing that names her taste back to her. Her feed starts there,
// then goes on from what she keeps. The worker chooses the photos and makes
// the lane (/feed/start, wantd-reserve start_picks.js). What she touched on
// her phone starts her feed here too.
// First the arithmetic, then her answer and her lane, then the page itself.
// Tested by tools/screens/start.mjs.
(function (root) {
"use strict";
const LEAST = 3, DAY = 20 * 36e5, RENEW = 6 * 36e5;

/// Two cards of the lane for one of the wall while the lane lasts, then the
/// wall alone, in its own order. A product shows once: the lane's card, and
/// the wall's leaves.
function weave(wall, lane, key) {
  if (!lane.length) return wall;
  const held = new Set(lane.map(key)), rest = wall.filter((it) => !held.has(key(it))), out = [];
  let j = 0;
  for (let i = 0; i < lane.length; i += 2) {
    out.push(...lane.slice(i, i + 2));
    if (j < rest.length) out.push(rest[j++]);
  }
  return out.concat(rest.slice(j));
}
/// What to do with the lane held in this browser. `base`: her side and what
/// she touched; `key`: the same with her latest wants, null while her list
/// has not arrived.
function step(held, base, key, now) {
  if (!held || held.base !== base) return "ask";
  const age = now - held.at;
  return age < (key === null || held.key === key ? DAY : RENEW) ? "keep" : "renew";
}

// ---------------------------------------------------------------------------
// Her answer, kept in this browser under her own id.
// ---------------------------------------------------------------------------
const NOTE = "wantd.start.v1", SEEN = "wantd.start.seen", LANE = "wantd.start.lane.";
const read = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
function note() {
  const n = read(NOTE), me = meID();
  return n && Array.isArray(n.picks) && (!me || n.o === me) ? n : null;
}
const picks = () => { const n = note(); return n && n.picks.length >= LEAST ? n.picks : []; };
/// Her answer: what she touched, or nothing ("Not now").
function keep(owner, marks, told) { write(NOTE, { o: owner, picks: marks, told: !!told }); deal(); }
/// She leaves this browser: the next member is asked for herself.
function forget() {
  try { for (const k of Object.keys(localStorage)) if (k.startsWith("wantd.start.")) localStorage.removeItem(k); } catch (e) {}
  failed.clear(); deal();
}
async function post(body) {
  const r = await fetch(API + "/feed/start/picks", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error("start picks " + r.status);
  return r.json();
}
/// Her answer, told to the worker once; a try that fails waits for the next
/// visit. `proof` gives what the worker knows her by.
async function tell(proof) {
  const n = note();
  if (!n || n.told) return;
  try {
    await post({ proof: await proof(), picks: n.picks });
    const now = note();
    if (now && now.o === n.o && now.picks.join() === n.picks.join()) write(NOTE, Object.assign(now, { told: true }));
  } catch (e) { console.log("start picks not told", e); }
}
/// Whether to ask her now. Her other devices are asked first, through the
/// worker; no answer from it, no question: the next visit asks.
async function shouldAsk(owner, proof) {
  const n = note();
  if (n && n.o === owner) { tell(proof); return false; }
  try {
    const a = await post({ proof: await proof() });
    if (meID() !== owner || !a || typeof a.done !== "boolean") return false;
    if (!a.done) return true;
    keep(owner, Array.isArray(a.picks) ? a.picks : [], true);
    ready();   // what she touched on her phone: her next feed here starts there
  } catch (e) { console.log("start picks not read", e); }
  return false;
}

// ---------------------------------------------------------------------------
// Her lane: the pieces like those she touched, then like what she keeps, one
// a side, kept a day in this browser. The wall in front of her never changes
// for a newer one: the next deal starts from it.
// ---------------------------------------------------------------------------
const word = () => madeFor || "e";
const baseOf = (side, marks) => side + "|" + marks.slice().sort().join(",");
let dealt = new Map(), seenAt = null;      // the lanes of this deal, and what she had seen of them when it began
const asking = new Map(), failed = new Map();
function deal() { dealt = new Map(); seenAt = null; }
/// A new order: what she saw of the lane is out of its way.
const seenThen = () => (seenAt = seenAt || new Set(read(SEEN) || []));
function lay(side, held) {
  dealt.set(side, held.items);
  for (const [id, who] of Object.entries(held.people || {})) if (!river.profiles[id]) river.profiles[id] = who;
}
/// The mark the worker knows a product by (like_keep.js productMark).
async function mark(u) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(urlKey(u)));
  return Array.from(new Uint8Array(d).slice(0, 10), (b) => b.toString(16).padStart(2, "0")).join("");
}
async function wantsNow() {
  const list = window.Wishes && window.Wishes.latestLinks ? window.Wishes.latestLinks(8) : null;
  return list && Promise.all(list.map(mark));
}
/// The lane of the side she looks at, laid for this deal: at once when this
/// browser holds it, else once the worker answered. True when it came late.
async function ready() {
  const side = word(), marks = picks();
  if (!marks.length) return false;
  const base = baseOf(side, marks), held = read(LANE + side);
  const here = held && held.base === base && Array.isArray(held.items);
  if (here && !dealt.has(side)) lay(side, held);
  const wants = await wantsNow().catch(() => null), key = wants && base + "|" + wants.join(",");
  const todo = step(here ? held : null, base, key, Date.now());
  if (todo === "keep") return false;
  const asked = ask(side, base, marks, wants || []);
  if (todo === "renew") return false;
  const lane = await asked;
  if (!lane || dealt.has(side) || baseOf(side, picks()) !== base) return false;
  lay(side, lane);
  return true;
}
function ask(side, base, marks, wants) {
  if (asking.has(base)) return asking.get(base);
  if (Date.now() - (failed.get(base) || 0) < 600000) return Promise.resolve(null);
  const job = (async () => {
    try {
      const a = await getJSON("/feed/start/lane?" + query(Object.assign({ g: side, p: marks.join(",") }, wants.length ? { s: wants.join(",") } : {})));
      if (!a || !Array.isArray(a.items)) throw new Error("no lane");
      // A member's own photo is signed for an hour: its worker's copy is kept.
      const items = a.items.filter((it) => it.n && it.u && (it.i || (it.ic && it.ic.length) || it.op) && !looksLikeStorefront(it.u)).map((it) => { const c = Object.assign({}, it); delete c.ia; return c; });
      const lane = { base, key: base + "|" + wants.join(","), at: Date.now(), items, people: a.profiles || {} };
      if (baseOf(side, picks()) === base && items.length) write(LANE + side, lane);
      return lane;
    } catch (e) { failed.set(base, Date.now()); console.log("lane failed", e); return null; }
    finally { asking.delete(base); }
  })();
  asking.set(base, job);
  return job;
}
/// The wall with her lane laid in, under the wall's own rules (`shows`).
function woven(wall, shows) {
  const lane = picks().length ? dealt.get(word()) : null;
  if (!lane || !lane.length) return wall;
  const gone = seenThen();
  return weave(wall, lane.filter((it) => !gone.has(it.id) && shows(it)), (it) => urlKey(it.u));
}
/// The lane's cards she has had in front of her, for the next deal.
const eye = new IntersectionObserver((entries) => {
  const now = entries.filter((e) => e.isIntersecting);
  if (!now.length) return;
  const seen = new Set(read(SEEN) || []);
  for (const e of now) { eye.unobserve(e.target); seen.add(e.target.dataset.id); }
  write(SEEN, [...seen].slice(-400));
}, { threshold: 0.6 });
function watch(wall) {
  const lane = dealt.get(word());
  if (!lane) return;
  seenThen();
  const ids = new Set(lane.map((it) => it.id));
  for (const c of wall.querySelectorAll(".card:not([data-eyed])")) if (ids.has(c.dataset.id)) { c.dataset.eyed = "1"; eye.observe(c); }
}

// ---------------------------------------------------------------------------
// The photos, and the page: on the entrance's cobalt, or on the feed's own
// paper for a member already in. A line, the wall, one act.
// ---------------------------------------------------------------------------
const walls = new Map();
function wallOf(side) {
  if (!walls.has(side)) walls.set(side, getJSON("/feed/start?g=" + side).then((a) => {
    const list = (a.items || []).filter((it) => it.mk && it.n && it.u && hasPhoto(it));
    if (list.length < 12) throw new Error("short wall");
    return list;
  }).catch((e) => { walls.delete(side); console.log("start wall failed", e); return null; }));
  return walls.get(side);
}
const node = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const CHECK = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.4 6.4 L4.9 8.9 L9.7 3.5"/></svg>';
/// Fills `page` (a .love box). `done`: what she touched, in her order;
/// `later`: "Not now", which the entrance does not have.
function build(page, { photos, act, done, later }) {
  page.classList.add("love");
  const scroll = node("div", "lscroll"), words = node("div", "lwords"), wall = node("div", "lwall"), foot = node("div", "lfoot");
  words.appendChild(node("h1", null, T.startTitle)); words.appendChild(node("p", null, T.startLine));
  scroll.appendChild(words); scroll.appendChild(wall); page.appendChild(scroll); page.appendChild(foot);
  const chosen = [];
  let leaving = false;
  const go = node("button", "lgo"); go.type = "button"; go.disabled = true; go.appendChild(node("span", null, act));
  go.addEventListener("click", () => {
    if (leaving || chosen.length < LEAST) return;
    leaving = true; page.classList.add("leaving"); go.setAttribute("aria-busy", "true");
    done(chosen.slice());
  });
  foot.appendChild(go);
  if (later) { const l = node("button", "llater", T.startLater); l.type = "button"; l.addEventListener("click", () => { if (!leaving) later(); }); foot.appendChild(l); }
  const tiles = photos.map((it) => {
    const b = node("button", "lphoto photo waiting"); b.type = "button";
    b.style.setProperty("--ar", String(1 / ratioOf(it)));
    b.setAttribute("aria-label", it.n); b.setAttribute("aria-pressed", "false");
    photoInto(b, it);
    // A shop that refuses its photo leaves no empty place: there is nothing to touch.
    b.addEventListener("error", () => setTimeout(() => {
      if (b.querySelector("img")) return;
      b.remove(); it.gone = true;
      const at = chosen.indexOf(it.mk);
      if (at >= 0 && !leaving) { chosen.splice(at, 1); go.disabled = chosen.length < LEAST; }
    }), true);
    const c = node("span", "lcheck"); c.innerHTML = CHECK; b.appendChild(c);
    b.addEventListener("click", () => {
      if (leaving) return;
      const at = chosen.indexOf(it.mk);
      if (at < 0) chosen.push(it.mk); else chosen.splice(at, 1);
      b.setAttribute("aria-pressed", at < 0 ? "true" : "false");
      go.disabled = chosen.length < LEAST;
    });
    return b;
  });
  // Three on a phone, as many as the window holds on a wider one, each photo
  // to the shortest column.
  let columns = 0;
  const lay = () => {
    const w = page.clientWidth;
    if (!w) return;
    const n = w < 768 ? 3 : Math.max(4, Math.min(9, Math.floor(w / 150)));
    if (n === columns) return;
    columns = n; wall.textContent = "";
    const cols = Array.from({ length: n }, () => wall.appendChild(node("div"))), tall = cols.map(() => 0);
    photos.forEach((it, i) => { if (it.gone) return; const k = tall.indexOf(Math.min(...tall)); cols[k].appendChild(tiles[i]); tall[k] += ratioOf(it) + 0.06; });
  };
  new ResizeObserver(lay).observe(page);
}

root.StartPicks = { LEAST, weave, step, picks, keep, forget, tell, shouldAsk, deal, ready, woven, watch, wallOf, word, build };
})(window);
