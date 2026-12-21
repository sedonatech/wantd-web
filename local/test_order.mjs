// SED-1127, SED-1117: the same cases as iOS local/test_hand_order.swift.  node local/test_order.mjs
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const m = { exports: {} }; new Function("module", readFileSync(new URL("../feed/order.js", import.meta.url), "utf8"))(m);
const O = m.exports; let bad = 0;
const check = (why, ok) => { console.log((ok ? "ok   " : "FAIL ") + why); if (!ok) bad += 1; };
const rnd = (n) => Math.floor(Math.random() * n);
const many = (n, stars = 0) => Array.from({ length: n }, (_, i) => ({ id: "p" + i, index: i - n, at: n - i, star: i < stars }));
let all;
function move(id, slot, keep = () => true) {
  const piece = all.find((x) => x.id === id), shown = all.slice().sort(O.byHand).filter((x) => keep(x) && x.id !== id);
  const w = O.place(piece, slot, shown, all), want = shown.map((x) => x.id); want.splice(O.clamp(slot, piece.star, shown), 0, id);
  all = all.map((x) => (w.has(x.id) ? { ...x, index: w.get(x.id) } : x)).sort(O.byHand);
  return { right: all.filter(keep).map((x) => x.id).join() === want.join(), writes: w.size };
}
all = many(1199); let r = move("p1100", 0); check("1,199 pieces, last to first: one write", r.right && r.writes === 1);
r = move("p5", 1198); check("first to last: one write", r.right && r.writes === 1);
r = move(all[5].id, 5); check("dropped where it was: nothing written", r.right && r.writes === 0);
all = many(300); let ok = true; for (let i = 0; i < 1500; i++) { r = move(all[rnd(300)].id, rnd(300)); ok = ok && r.right && r.writes <= 3; } check("1,500 moves at random", ok);
all = many(40); ok = true; for (let i = 0; i < 2000; i++) { r = move(all[2].id, 1); ok = ok && r.right && r.writes <= 12; } check("the same gap again and again", ok);
all = many(300); const mine = new Set(all.filter((_, i) => i % 3 === 0).map((x) => x.id)); ok = true;
for (let i = 0; i < 500; i++) { r = move([...mine][rnd(100)], rnd(100), (x) => mine.has(x.id)); ok = ok && r.right && r.writes <= 3; } check("inside one list", ok);
all = many(50, 4); r = move("p30", 0); check("dropped before the stars: right after them", r.right && all[4].id === "p30");
r = move("p0", 40); check("a star stays among the stars", r.right && all[3].id === "p0");
all = many(40).map((x) => ({ ...x, index: 0 })); r = move("p30", 10); check("pieces that share one number", r.right && r.writes <= 11);
all = many(20).map((x, i) => ({ ...x, fixed: i % 2 === 0 })); const w = O.place(all[1], 9, all.filter((x) => x.id !== "p1"), all); check("another member's piece is never written", w.size === 1 && w.has("p1"));
const L = [{ id: "a", createdAt: 1 }, { id: "b", createdAt: 2 }, { id: "m", isMain: true, createdAt: 9 }, { id: "c", createdAt: 3 }];
const s = (o) => O.arrange(L, o).map((x) => x.id).join("");
check("lists follow her order", s(["C", "A"]) === "mcab" && s([]) === "mabc" && s(null) === "mabc");
console.log(bad ? bad + " FAILED" : "ALL GOOD"); process.exit(bad ? 1 : 0);
