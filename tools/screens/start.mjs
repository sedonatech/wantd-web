// Tap what you love (SED-1139), played in a real browser against made-up
// data: the arithmetic, then a member already in (asked once, her answer
// told, her feed starting there, "Not now"), one who answered on her phone,
// one who chose Women, and the entrance. No network, no production.
//   node tools/screens/start.mjs
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { serve } from "./server.mjs";
import { answer, SESSION, photo } from "./fixtures.mjs";

const { port, close } = await serve(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../.."));
const browser = await chromium.launch({ channel: "chrome", headless: true });
let bad = 0;
const check = (name, ok, more = "") => { if (!ok) bad += 1; console.log((ok ? "ok   " : "FAIL ") + name + (ok ? "" : "  " + more)); };

async function open(opts, { start = "/feed/", side = "", signed = true, state = {} } = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "en-GB" });
  const calls = [], errors = [];
  await context.route("**/*", (route) => {
    const req = route.request(), u = req.url();
    if (state.refused && u.includes(state.refused)) return route.abort();
    if (u.startsWith("https://img.fixture.test/")) return route.fulfill({ status: 200, contentType: "image/svg+xml", body: photo(u) });
    let body = null; try { body = req.postDataJSON(); } catch (e) {}
    if (u.includes("/__api/feed/start")) calls.push({ path: u.replace(/^.*__api/, ""), body });
    if (u.includes("/feed/start/picks")) {
      if (state.down) return route.fulfill({ status: 503, body: "" });
      if (body && body.picks) { state.done = true; state.picks = body.picks; }
      return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(body && body.picks ? { ok: true } : { done: !!state.done, picks: state.picks || [] }) });
    }
    if (state.noWall && u.includes("/feed/start?")) return route.fulfill({ status: 500, body: "" });
    const a = answer(req.method(), u, opts, body);
    if (a) return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(a) });
    if (u.startsWith(`http://127.0.0.1:${port}/`)) return route.continue();
    return route.abort();
  });
  await context.addInitScript(({ session, side, signed }) => {
    if (localStorage.getItem("seeded")) return;
    localStorage.setItem("seeded", "1");
    if (signed) localStorage.setItem("wantd.account.v1", JSON.stringify(session));
    if (side) localStorage.setItem("wantd.feed.madeFor", side);
  }, { session: SESSION, side, signed });
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  const url = `http://127.0.0.1:${port}${start}${start.includes("?") ? "&" : "?"}lang=en`;
  await page.goto(url);
  return { page, calls, errors, context, state, again: () => page.goto(url), wait: (ms) => page.waitForTimeout(ms),
    asked: () => page.locator("#wStart.in").waitFor({ timeout: 6000 }).then(() => true, () => false),
    touch: async (root, n) => { for (let i = 0; i < n; i++) await page.locator(`${root} .lphoto`).nth(i * 4).click(); },
    gone: () => page.locator("#wStart").waitFor({ state: "hidden", timeout: 12000 }).then(() => true, () => false),
    // The first cards in the order the wall was dealt: the first of each column, then the second.
    top: (n) => page.evaluate((n) => { const cols = [...document.querySelectorAll("#riverWall .col")]; const out = []; for (let r = 0; r < n; r++) for (const c of cols) if (c.children[r]) out.push(c.children[r].dataset.id); return out; }, n),
  };
}
const lane = (ids) => ids.filter((id) => id.startsWith("LANE-")).length;

const jobs = [], job = (run) => jobs.push(run);

// ---- The arithmetic.
job(async () => {
  const t = await open({}, { signed: false });
  await t.page.locator("#riverWall .card").first().waitFor();
  const r = await t.page.evaluate(() => {
    const { weave, step } = window.StartPicks, k = (x) => x.toLowerCase(), H = 36e5, h = (base, key, ago) => ({ base, key, at: 100 * H - ago * H });
    return [weave(["1", "2", "3", "4"], ["a", "b", "c", "d", "e"], k).join(""), weave(["A", "1", "B", "2"], ["a", "b", "c"], k).join(""), weave(["1"], [], k).join(""), weave(["1"], ["a", "b", "c", "d"], k).join(""),
      step(null, "b", "k", 100 * H), step(h("x", "k", 0), "b", "k", 100 * H), step(h("b", "k", 19), "b", "k", 100 * H), step(h("b", "k", 21), "b", "k", 100 * H), step(h("b", "o", 5), "b", "k", 100 * H), step(h("b", "o", 7), "b", "k", 100 * H), step(h("b", "o", 7), "b", null, 100 * H)].join(" ");
  });
  check("the lane's arithmetic", r === "ab1cd2e34 ab1c2 1 ab1cd ask ask keep renew keep renew keep", r);
  await t.wait(2500);
  check("a visitor is never asked", !t.calls.length && await t.page.locator("#wStart").isHidden(), JSON.stringify(t.calls));
  await t.context.close();
});
// ---- A member already in.
job(async () => {
  const t = await open({});
  check("asked over the feed", await t.asked());
  check("two photos are not enough", await (async () => { await t.touch("#wStart", 2); return t.page.locator("#wStart .lgo").isDisabled(); })());
  await t.page.locator("#wStart .lphoto").nth(4).click();
  check("a photo touched twice is let go", await t.page.locator('#wStart .lphoto[aria-pressed="true"]').count() === 1);
  await t.page.locator("#wStart .lphoto").nth(4).click(); await t.page.locator("#wStart .lphoto").nth(8).click();
  const before = lane(await t.top(4));
  await t.page.locator("#wStart .lgo").click();
  check("the page leaves by itself", await t.gone());
  check("her answer told, once", t.calls.filter((c) => c.body && c.body.picks).length === 1 && t.state.picks.length === 3, JSON.stringify(t.calls));
  check("the mark sent is the worker's", t.state.picks.every((m) => /^0{18}\d\d$/.test(m)), JSON.stringify(t.state.picks));
  const top = await t.top(3);
  check("her feed starts there", before === 0 && lane(top) >= 4 && top[0].startsWith("LANE-"), JSON.stringify(top));
  check("the page scrolls again", await t.page.evaluate(() => !document.body.classList.contains("held")));
  const ids = await t.page.evaluate(() => [...document.querySelectorAll("#riverWall .card")].map((c) => c.dataset.id));
  check("no card twice", new Set(ids).size === ids.length);
  await t.wait(600);
  await t.again(); await t.page.locator("#riverWall .card").first().waitFor(); await t.wait(3000);
  check("never asked again", await t.page.locator("#wStart").isHidden());
  const seen = await t.page.evaluate(() => JSON.parse(localStorage.getItem("wantd.start.seen") || "[]"));
  check("what she saw of it is remembered", seen.length > 0 && seen.every((id) => id.startsWith("LANE-")), JSON.stringify(seen));
  const now = await t.top(4);
  check("and left out of the next deal", !now.some((id) => top.slice(0, 2).includes(id)), JSON.stringify(now));
  check("no error on the page", !t.errors.length, t.errors.join(" | "));
  await t.page.evaluate(() => window.Account.signOut()); await t.wait(500);
  check("nothing stays when she signs out", await t.page.evaluate(() => !Object.keys(localStorage).some((k) => k.startsWith("wantd.start."))));
  await t.context.close();
});
// ---- Not now, by the word and by Escape.
for (const way of ["word", "Escape"]) job(async () => {
  const t = await open({});
  await t.asked();
  const top = await t.top(4);
  if (way === "word") await t.page.locator("#wStart .llater").click(); else await t.page.keyboard.press("Escape");
  check(`Not now (${way}): the feed as it was`, await t.gone() && JSON.stringify(await t.top(4)) === JSON.stringify(top));
  await t.wait(300);
  check(`Not now (${way}): told as an empty answer`, t.state.done === true && t.state.picks.length === 0);
  await t.again(); await t.wait(3500);
  check(`Not now (${way}): never asked again`, await t.page.locator("#wStart").isHidden());
  await t.context.close();
});
// ---- She answered on her phone.
job(async () => {
  const t = await open({}, { state: { done: true, picks: ["0000000000000000000a", "0000000000000000000b", "0000000000000000000c"] } });
  await t.wait(3500);
  check("answered on her phone: not asked here", await t.page.locator("#wStart").isHidden());
  await t.again(); await t.page.locator("#riverWall .card").first().waitFor(); await t.wait(1500);
  check("and her feed starts there here too", lane(await t.top(3)) >= 4, JSON.stringify(await t.top(3)));
  await t.context.close();
});
// ---- The worker does not answer; a card is open.
job(async () => {
  const t = await open({}, { state: { down: true } });
  await t.wait(3500);
  check("no answer from the worker, no question", await t.page.locator("#wStart").isHidden() && !t.errors.length);
  await t.context.close();
  const o = await open({});
  await o.page.locator("#riverWall .card .photo").first().click(); await o.wait(3500);
  check("never over an open card", await o.page.locator("#wStart").isHidden() && !o.state.done);
  await o.context.close();
});
// ---- A shop refuses its photo.
job(async () => {
  const t = await open({}, { state: { refused: "S0-A1" } });
  await t.asked(); await t.wait(800);
  check("a refused photo leaves no empty place", await t.page.locator("#wStart .lphoto").count() === 29);
  await t.context.close();
});
// ---- Women chosen: her side's own wall.
job(async () => {
  const t = await open({}, { side: "w" });
  await t.asked();
  check("her side's photos", t.calls.some((c) => c.path === "/feed/start?g=w"), JSON.stringify(t.calls));
  await t.touch("#wStart", 3); await t.page.locator("#wStart .lgo").click(); await t.gone();
  check("her side's lane", t.calls.some((c) => c.path.startsWith("/feed/start/lane?g=w&p=")));
  const top = await t.top(3);
  check("her side's wall starts there", top[0].startsWith("LANE-") && lane(top) >= 4, JSON.stringify(top));
  await t.context.close();
});
// ---- The entrance, for real; then with no photos.
for (const noWall of [false, true]) job(async () => {
  const t = await open({ newcomer: true }, { start: "/feed/?tab=wishes", state: { noWall } });
  const p = t.page, on = "#wEnter .epage.in:not(.out) ";
  await p.locator(on + ".efield input").fill("Claire"); await p.locator(on + ".ebar.ready").click();
  await p.locator(on + ".ewheels").waitFor(); await p.locator("#wEnter .epage:not(.out) .equiet").click();
  await p.locator(on + ".eheard button").first().click(); await p.locator(on + ".ebar.ready").click();
  if (!noWall) {
    await p.locator("#wEnter .epage.love.in").waitFor();
    await t.touch("#wEnter", 3); await p.locator("#wEnter .lgo").click();
  }
  await p.locator("#wEnter .epage.in:not(.love):not(.out) .eheard svg").first().waitFor();
  await t.wait(1500);
  if (noWall) check("no photos: the entrance goes on, and asks nothing", !t.calls.some((c) => c.body));
  else {
    check("the entrance: kept and told", t.state.done && t.state.picks.length === 3, JSON.stringify(t.calls));
    const first = await p.evaluate(() => side.items[0] && side.items[0].id);
    check("the entrance: the feed behind it starts there", String(first).startsWith("LANE-"), first);
  }
  check("the entrance: no error", !t.errors.length, t.errors.join(" | "));
  await t.context.close();
});
// Each scenario has its own browser context: four at a time.
await Promise.all([1, 2, 3, 4].map(async () => { while (jobs.length) { try { await jobs.shift()(); } catch (e) { check("played to its end", false, e.message.split("\n")[0]); } } }));
await browser.close(); await close();
console.log(bad ? bad + " failed" : "all good");
process.exit(bad ? 1 : 0);
