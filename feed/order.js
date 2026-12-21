// The order she gives by hand, on the web (iOS HandOrder and HoldAndDrag,
// SED-1127, SED-1117). First the arithmetic: a moved piece takes a number
// between its two new neighbours, so one move is one write, however many she
// keeps. Then the gesture. Tested by local/test_order.mjs.
(function (root) {
"use strict";

// An entry: { id, index, at (added), star, fixed (another member's piece) }.
const byHand = (a, b) => (b.star ? 1 : 0) - (a.star ? 1 : 0) || a.index - b.index || b.at - a.at;

/// Where a piece may land among the others shown: the stars open the list.
function clamp(slot, star, shown) {
  let stars = 0; while (stars < shown.length && shown[stars].star) stars += 1;
  const within = Math.min(Math.max(slot, 0), shown.length);
  return star ? Math.min(within, stars) : Math.max(within, stars);
}

/// `count` numbers strictly between two others, or null when they do not fit.
function numbers(count, above, below) {
  const out = (f) => Array.from({ length: count }, (_, i) => f(i + 1));
  if (above == null && below == null) return out((i) => i - 1);
  if (below == null) return out((i) => above + i);
  if (above == null) return out((i) => below - (count + 1 - i));
  const step = (below - above) / (count + 1);
  return step > Math.max(Math.abs(above), Math.abs(below), 1) * 1e-11 ? out((i) => above + step * i) : null;
}

/// The numbers to write, id -> index, so that `piece` stands at `slot` of
/// `shown` (what she has on screen, without the piece). `all` is everything
/// that can stand between two of them unseen.
function place(piece, slot, shown, all) {
  const none = new Map();
  if (piece.fixed) return none;
  const star = !!piece.star, to = clamp(slot, star, shown);
  const others = all.filter((x) => x.id !== piece.id && !!x.star === star).sort(byHand);
  const find = (x) => (x && !!x.star === star ? others.findIndex((o) => o.id === x.id) : -1);
  const above = find(shown[to - 1]), below = find(shown[to]);
  const at = above >= 0 ? above + 1 : below;
  if (!others.length || at < 0) return none;
  if ((at === 0 || byHand(others[at - 1], piece) < 0) && (at === others.length || byHand(piece, others[at]) < 0)) return none;
  const written = (low, high) => {
    const fit = numbers(high - low + 1, low > 0 ? others[low - 1].index : null, high < others.length ? others[high].index : null);
    if (!fit) return null;
    const ids = others.slice(low, high).map((x) => x.id); ids.splice(at - low, 0, piece.id);
    return new Map(ids.map((id, i) => [id, fit[i]]));
  };
  const alone = written(at, at); if (alone) return alone;
  // No room between the two: the fewest neighbours that make some, never another member's.
  let under = 0; while (under < at && !others[at - 1 - under].fixed) under += 1;
  let over = 0; while (at + over < others.length && !others[at + over].fixed) over += 1;
  for (let k = 1; k <= Math.max(under, over); k += 1) {
    const fit = (k <= under && written(at - k, at)) || (k <= over && written(at, at + k));
    if (fit) return fit;
  }
  return written(at - under, at + over) || new Map([[piece.id, (others[at - 1] || others[at]).index]]);
}

/// Lists in the order she gave them, the main one first; those she never moved after, oldest first.
function arrange(lists, order) {
  const rank = new Map((order || []).map((x, i) => [String(x).toUpperCase(), i]));
  const at = (l) => (l.isMain ? -1 : rank.has(String(l.id).toUpperCase()) ? rank.get(String(l.id).toUpperCase()) : Infinity);
  return lists.slice().sort((a, b) => { const x = at(a), y = at(b); return x !== y ? (x < y ? -1 : 1) : (a.createdAt || 0) - (b.createdAt || 0); });
}

/// The gesture. With a mouse the thing is pressed and slid; with a finger it
/// is held first, so the page still scrolls. One gesture for the whole wall.
///   host, selector     the wall, and what moves on it (each with data-id)
///   sideways           a row of words rather than columns of cards
///   mayMove(id)        hers, in her own order
///   allowed(slot, id)  the nearest place it may take
///   show(ids)          stands the things in that order (the others glide)
///   held(id)           held by a finger, let go without moving
///   drop(id, slot)     she let go: its place among the others
function wire(host, o) {
  let drag = null, press = null, lastEnd = -Infinity;
  const nodes = () => [...host.querySelectorAll(o.selector)];
  const rtl = () => getComputedStyle(host).direction === "rtl";
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Stands the things in their new order; each glides from where it was.
  const settle = (change) => {
    const before = new Map(nodes().map((n) => [n, n.getBoundingClientRect()]));
    change();
    if (calm()) return;
    for (const [n, a] of before) {
      if (!n.isConnected) continue;
      const b = n.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
      // Only what she can see moves: a long list has a thousand cards.
      if (Math.min(a.top, b.top) > innerHeight + 200 || Math.max(a.bottom, b.bottom) < -200) continue;
      if ((dx || dy) && n.animate) n.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(.3,.7,.2,1)" });
    }
  };
  const under = (x, y) => {
    const all = nodes();
    if (o.sideways) {
      let best = null, far = Infinity;
      for (const n of all) { const r = n.getBoundingClientRect(), d = Math.abs((r.left + r.right) / 2 - x); if (d < far) { far = d; best = [n, r]; } }
      return best && { id: best[0].dataset.id, after: (x > (best[1].left + best[1].right) / 2) !== rtl() };
    }
    for (const n of all) {
      const r = n.getBoundingClientRect();
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return { id: n.dataset.id, after: y > (r.top + r.bottom) / 2 };
    }
    return null;
  };
  const same = (a, b) => !!a && !!b && a.id === b.id && a.after === b.after;

  const lift = (n, x, y) => {
    const r = n.getBoundingClientRect(), ghost = n.cloneNode(true);
    ghost.classList.add("inhand"); ghost.setAttribute("aria-hidden", "true"); ghost.removeAttribute("data-id");
    ghost.style.cssText = `position:fixed;left:0;top:0;margin:0;animation:none;transition:none;opacity:1;pointer-events:none;z-index:70;width:${r.width}px;height:${r.height}px`;   // layer-exempt: the card under her finger while she moves it, not a surface
    document.body.appendChild(ghost);
    n.classList.add("away");
    const ids = nodes().map((k) => k.dataset.id);
    drag = { id: n.dataset.id, ghost, gx: x - r.left, gy: y - r.top, ids: o.order ? o.order() : ids, resting: under(x, y), settled: null, x, y };
    drag.slot = drag.ids.indexOf(drag.id);
    follow();
    document.documentElement.classList.add("moving");
    let last = performance.now();
    const beat = (now) => { if (!drag || drag.landing) return; const dt = Math.min((now - last) / 1000, 0.05); last = now; edges(dt); room(now); drag.frame = requestAnimationFrame(beat); };
    drag.frame = requestAnimationFrame(beat);
  };
  const follow = () => { drag.ghost.style.transform = `translate(${drag.x - drag.gx}px,${drag.y - drag.gy}px) scale(1.04)`; };
  // The page follows a finger near its edge.
  const edges = (dt) => {
    if (o.sideways) {
      const r = host.getBoundingClientRect(), z = 44;
      const p = drag.x < r.left + z ? -(r.left + z - drag.x) / z : drag.x > r.right - z ? (drag.x - r.right + z) / z : 0;
      if (p) host.scrollLeft += Math.max(-1, Math.min(1, p)) * 420 * dt;
      return;
    }
    const z = 110, h = innerHeight;
    const p = drag.y < z ? -(z - drag.y) / z : drag.y > h - z ? (drag.y - h + z) / z : 0;
    if (p) scrollBy({ top: Math.max(-1, Math.min(1, p)) * 900 * dt, behavior: "instant" });
  };
  // The others make room under it.
  const room = (now) => {
    const spot = under(drag.x, drag.y);
    if (!spot) return;
    if (drag.settled) {
      if (now - drag.settled.at < 280) return;   // still gliding
      if (Math.hypot(drag.x - drag.settled.x, drag.y - drag.settled.y) < 24) drag.resting = spot;
      drag.settled = null;
    }
    if (same(spot, drag.resting)) return;
    drag.resting = spot;
    if (spot.id === drag.id) return;
    const others = drag.ids.filter((x) => x !== drag.id), target = others.indexOf(spot.id);
    if (target < 0) return;
    const next = o.allowed(spot.after ? target + 1 : target, drag.id);
    if (next === drag.slot) return;
    drag.slot = next; drag.settled = { x: drag.x, y: drag.y, at: now };
    others.splice(next, 0, drag.id);
    settle(() => o.show(others));
  };
  const land = (cancelled) => {
    const d = drag; if (!d || d.landing) return;
    d.landing = true; cancelAnimationFrame(d.frame); lastEnd = performance.now();
    if (cancelled) { d.slot = d.ids.indexOf(d.id); settle(() => o.show(d.ids)); }
    const n = nodes().find((k) => k.dataset.id === d.id), r = n && n.getBoundingClientRect();
    const end = () => {
      if (drag !== d) return;
      drag = null; d.ghost.remove(); if (n) n.classList.remove("away");
      document.documentElement.classList.remove("moving");
      if (!cancelled) o.drop(d.id, d.slot);
    };
    if (!r || calm()) { end(); return; }
    d.ghost.style.transition = "transform .24s cubic-bezier(.3,.7,.2,1), box-shadow .24s"; d.ghost.style.boxShadow = "none";
    d.ghost.style.transform = `translate(${r.left}px,${r.top}px)`;
    setTimeout(end, 250);
  };
  const thing = (e) => { const n = e.target.closest && e.target.closest(o.selector); return n && host.contains(n) && !e.target.closest("a, input, .star, .wedit") ? n : null; };
  const drop = () => { if (press) { clearTimeout(press.timer); press = null; } };

  // The mouse.
  host.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || drag) return;
    const n = thing(e); if (!n || !o.mayMove(n.dataset.id)) return;
    const sx = e.clientX, sy = e.clientY;
    const move = (m) => {
      if (!drag) { if (Math.hypot(m.clientX - sx, m.clientY - sy) < 6) return; lift(n, sx, sy); }
      if (drag.landing) return;
      m.preventDefault(); drag.x = m.clientX; drag.y = m.clientY; follow();
    };
    const key = (k) => { if (k.key === "Escape" && drag) { k.stopPropagation(); k.preventDefault(); off(); land(true); } };
    const up = () => { off(); if (drag) land(false); };
    const off = () => { removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); removeEventListener("keydown", key, true); };
    addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up); addEventListener("keydown", key, true);
  });
  // A photo or a link would leave with the browser's own drag.
  host.addEventListener("dragstart", (e) => { if (thing(e)) e.preventDefault(); });
  // The finger: held, then slid.
  host.addEventListener("touchstart", (e) => {
    drop();
    if (e.touches.length !== 1 || drag) return;
    const n = thing(e), t = e.touches[0]; if (!n) return;
    const may = o.mayMove(n.dataset.id); if (!may && !o.held) return;
    press = { n, x: t.clientX, y: t.clientY, may, ready: false };
    press.timer = setTimeout(() => { if (!press) return; press.ready = true; lastEnd = performance.now(); if (press.may) n.classList.add("lifted"); if (navigator.vibrate) navigator.vibrate(8); }, 350);
  }, { passive: true });
  host.addEventListener("touchmove", (e) => {
    const t = e.touches[0];
    if (drag) { e.preventDefault(); if (!drag.landing) { drag.x = t.clientX; drag.y = t.clientY; follow(); } return; }
    if (!press) return;
    const far = Math.hypot(t.clientX - press.x, t.clientY - press.y);
    if (!press.ready) { if (far > 10) drop(); return; }
    e.preventDefault();
    if (far > 8 && press.may) { const p = press; p.n.classList.remove("lifted"); press = null; lift(p.n, p.x, p.y); drag.x = t.clientX; drag.y = t.clientY; follow(); }
  }, { passive: false });
  const touchEnd = (cancelled) => () => {
    if (drag) { land(cancelled); return; }
    if (!press) return;
    const p = press; p.n.classList.remove("lifted"); drop();
    if (p.ready) { lastEnd = performance.now(); if (!cancelled && o.held) o.held(p.n.dataset.id); }
  };
  host.addEventListener("touchend", touchEnd(false)); host.addEventListener("touchcancel", touchEnd(true));
  // The menu a long press opens on a photo, and the click that ends a move.
  host.addEventListener("contextmenu", (e) => { if ((press && press.ready) || drag) e.preventDefault(); });
  host.addEventListener("click", (e) => { if (drag || performance.now() - lastEnd < 400) { e.preventDefault(); e.stopPropagation(); } }, true);
}

const api = { place, clamp, arrange, byHand, wire };
if (typeof module !== "undefined" && module.exports) module.exports = api; else root.WantdOrder = api;
})(typeof window !== "undefined" ? window : globalThis);
