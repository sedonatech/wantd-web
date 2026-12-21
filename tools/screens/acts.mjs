// What the web writes: her acts played in a real browser against made-up
// data, once as a member by email (the bridge) and once as an iCloud member
// (a CloudKit kept in memory), and what left the page compared with what the
// iPhone writes. No network, no production.
//   node tools/screens/acts.mjs
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { serve } from "./server.mjs";
import { answer, SESSION, NOW, ME, photo } from "./fixtures.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const { port, close } = await serve(ROOT);
const browser = await chromium.launch({ channel: "chrome", headless: true });
const MILA = "_0001" + "f".repeat(28), JONAS = "_0002" + "f".repeat(28), LOU = "_0004" + "f".repeat(28);
const MAIN = "1A1A1A1A-0000-4000-8000-000000000001", HOME = "1A1A1A1A-0000-4000-8000-000000000002", SKI = "3C3C3C3C-0000-4000-8000-000000000001", GROUP = "4D4D4D4D-0000-4000-8000-000000000001";
const uuid = (n) => "00000000-0000-4000-8000-0000000000" + String(n).padStart(2, "0");
const D = 864e5;

/// The same member's records, as iCloud holds them.
function veil(text, key) { const k = Buffer.from(key), b = Buffer.from(text); return Buffer.from(b.map((x, i) => x ^ k[i % k.length])).toString("base64"); }
function seed() {
  const r = [], add = (recordType, recordName, fields) => r.push({ recordType, recordName, recordChangeTag: "t0", fields: Object.fromEntries(Object.entries(fields).map(([k, value]) => [k, { value }])) });
  const item = (n, over) => add("Item", uuid(n), Object.assign({ name: "Piece " + n, store: "Arket", brand: "Arket", urlString: "https://arket.com/p/" + n, imageURLString: "https://img.fixture.test/me-" + n + ".svg", priceAmount: 100, priceCurrency: "EUR", priceText: "100 €", addedAt: NOW - n * D, sortIndex: n, ownerID: ME, status: "available", listIDs: [MAIN] }, over));
  item(1, { status: "reserved", reservedBy: MILA, reservedNote: veil("Joyeux anniversaire é", uuid(1)) });
  item(2, { listIDs: [MAIN, HOME] });
  item(3, { listIDs: [HOME] });
  item(4, { urlString: "https://www.arket.com/p/2", personalNote: "Size M", mostWanted: 1, addedAt: NOW - 90 * D });   // the same product as 2, older
  item(5, { listIDs: [SKI], rewantedFrom: MILA });
  add("List", `list-${ME}-${MAIN}`, { listUUID: MAIN, name: "Main Wishlist", ownerID: ME, isMain: 1, isPrivate: 0, createdAt: NOW - 300 * D });
  add("List", `list-${ME}-${HOME}`, { listUUID: HOME, name: "Home", ownerID: ME, isMain: 0, isPrivate: 0, createdAt: NOW - 200 * D, memberIDs: [JONAS, LOU], memberSince: [JONAS + "|" + (NOW - 9 * D) / 1000, LOU + "|" + (NOW - 9 * D) / 1000] });
  add("List", `list-${MILA}-${SKI}`, { listUUID: SKI, name: "Ski trip", ownerID: MILA, isMain: 0, isPrivate: 0, createdAt: NOW - 2 * D, memberIDs: [ME] });
  add("ListMembership", `membership-${HOME}-${LOU}`, { listUUID: HOME, memberID: LOU, state: "left", at: NOW - D });
  add("ListMembership", `listinvite-${HOME}-${LOU}`, { listUUID: HOME, memberID: LOU, state: "invited", at: NOW - 9 * D });
  add("Profile", "profile-wtd-claire", { ownerID: ME, handle: "wtd-claire", displayName: "Claire", currency: "GBP", madeFor: "everyone" });
  add("SantaDraw", "santa-" + GROUP, { listUUID: GROUP, groupName: "Christmas 2026", round: 1, budget: 30, currencyCode: "EUR", drawnBy: JONAS, participantIDs: [ME, MILA, JONAS] });
  add("Follow", `follow-${ME}-${MILA}`, { followerID: ME, followedID: MILA, status: "accepted" });
  add("Follow", `follow-${MILA}-${ME}`, { followerID: MILA, followedID: ME, status: "accepted" });
  add("Rewant", `rewant-aa-${ME}`, { userID: ME, productURL: "https://arket.com/p/5" });
  return r;
}
/// CloudKit JS, as much of it as the page uses, over an array in the page.
function fakeCloudKit({ rows, me }) {
  const all = new Map(rows.map((r) => [r.recordName, r])); window.__ck = all; window.__log = [];
  const copy = (r) => { const c = { ...r, fields: { ...r.fields } }; for (const [k, f] of Object.entries(c.fields)) if (f.value instanceof Blob) c.fields[k] = { value: { downloadURL: URL.createObjectURL(f.value) } }; return c; };
  const fits = (r, f) => { const v = r.fields[f.fieldName] && r.fields[f.fieldName].value, w = f.fieldValue.value; return f.comparator === "EQUALS" ? v === w : f.comparator === "IN" ? w.includes(v) : f.comparator === "LIST_CONTAINS" ? Array.isArray(v) && v.includes(w) : f.comparator === "BEGINS_WITH" ? String(v).startsWith(w) : false; };
  const names = (list) => [].concat(list).map((x) => (typeof x === "string" ? x : x.recordName));
  let tag = 1;
  const db = {
    performQuery: async (q) => ({ records: [...all.values()].filter((r) => r.recordType === q.recordType && (q.filterBy || []).every((f) => fits(r, f))).map(copy), moreComing: false }),
    fetchRecords: async (list) => { const found = names(list).map((n) => all.get(n)).filter(Boolean).map(copy); return { records: found, errors: found.length ? [] : [{ ckErrorCode: "NOT_FOUND" }], hasErrors: !found.length }; },
    saveRecords: async (list, opts) => {
      const out = [], errors = [];
      for (const r of [].concat(list)) {
        for (const [k, f] of Object.entries(r.fields)) if (Array.isArray(f.value) && !f.value.length) throw new Error("empty list " + k);
        const old = all.get(r.recordName), force = opts && opts.operationType === "forceUpdate";
        if (old && !force && r.recordChangeTag !== old.recordChangeTag) { errors.push({ ckErrorCode: "CONFLICT", recordName: r.recordName }); continue; }
        if (!old && r.recordChangeTag) { errors.push({ ckErrorCode: "NOT_FOUND", recordName: r.recordName }); continue; }
        const fields = old ? { ...old.fields } : {}; for (const [k, f] of Object.entries(r.fields)) if (f.value === null || f.value === undefined) delete fields[k]; else fields[k] = { value: f.value };
        const next = { recordType: r.recordType, recordName: r.recordName, recordChangeTag: "t" + ++tag, fields }; all.set(r.recordName, next); out.push(copy(next)); window.__log.push(["save", r.recordType, r.recordName]);
      }
      return { records: out, errors, hasErrors: errors.length > 0 };
    },
    deleteRecords: async (list) => { const errors = []; for (const n of names(list)) if (!all.delete(n)) errors.push({ ckErrorCode: "NOT_FOUND", recordName: n }); else window.__log.push(["delete", n]); return { records: [], errors, hasErrors: errors.length > 0 }; },
  };
  const never = new Promise(() => {});
  const c = { publicCloudDatabase: db, setUpAuth: async () => ({ userRecordName: me }), whenUserSignsIn: () => never, whenUserSignsOut: () => never };
  // The page never configures CloudKit on this address: the answer it would have had.
  Object.defineProperty(window, "wantdAuth", { get: () => ({ ready: true, identity: { userRecordName: me }, error: null }), set() {} });
  window.CloudKit = { configure() {}, getDefaultContainer: () => c };
}
const jpeg = await (async () => { const p = await browser.newPage({ viewport: { width: 400, height: 500 } }); await p.setContent(`<body style="margin:0">${photo("x")}</body>`); const b = await p.screenshot({ type: "jpeg", quality: 90 }); await p.close(); return b; })();

let failures = 0, passed = 0;
const ok = (what, yes, got) => { if (yes) passed++; else { failures++; console.log("  WRONG " + what + (got === undefined ? "" : ": " + JSON.stringify(got).slice(0, 400))); } };

async function open(mode, opts = {}) {
  const context = await browser.newContext({ viewport: { width: 1200, height: 900 }, locale: "en-GB", timezoneId: "Europe/London", permissions: ["clipboard-read", "clipboard-write"], acceptDownloads: true });
  const page = await context.newPage(), sent = [];
  page.setDefaultTimeout(4000);
  page.on("pageerror", (e) => ok("page error " + e.message, false));
  await page.clock.setFixedTime(NOW);
  await context.route("**/*", (route) => {
    const req = route.request(), u = req.url(); let body = null; try { body = req.postDataJSON(); } catch (e) {}
    if (req.method() !== "GET") sent.push({ method: req.method(), path: new URL(u).pathname.replace(/^\/__(bridge|api)/, ""), body });
    if (/cdn\.apple-cloudkit\.com/.test(u)) return route.fulfill({ status: 200, contentType: "text/javascript", body: "" });
    if (u.startsWith("https://img.fixture.test/")) return route.fulfill({ status: 200, contentType: "image/jpeg", headers: { "Access-Control-Allow-Origin": "*" }, body: jpeg });
    if (opts.answer) { const a = opts.answer(req.method(), new URL(u).pathname, body); if (a) return route.fulfill({ status: a.status || 200, contentType: "application/json", body: JSON.stringify(a) }); }
    const a = answer(req.method(), u, Object.assign({ kept: true, santa: "invited", note: true, pledge: false }, opts), body);
    if (a) return route.fulfill({ status: 200, contentType: "application/json", headers: { "Access-Control-Allow-Origin": "*" }, body: JSON.stringify(a) });
    return u.startsWith(`http://127.0.0.1:${port}/`) ? route.continue() : route.abort();
  });
  if (mode === "ck") await context.addInitScript(fakeCloudKit, { rows: seed(), me: ME });
  else await context.addInitScript((s) => { if (!sessionStorage.getItem("seeded")) { sessionStorage.setItem("seeded", "1"); localStorage.setItem("wantd.account.v1", JSON.stringify(s)); } }, SESSION);
  await page.goto(`http://127.0.0.1:${port}/feed/?bridge&tab=wishes&lang=en`);
  await page.waitForSelector("#wWall .card");
  const rec = (name) => page.evaluate((n) => { const r = window.__ck.get(n); return r ? Object.fromEntries(Object.entries(r.fields).map(([k, f]) => [k, f.value instanceof Blob ? "blob:" + f.value.size : f.value])) : null; }, name);
  const click = (s, n = 0) => page.locator(s).nth(n).click(), last = (test) => sent.filter(test).pop();
  const piece = async (id) => { await page.locator(`#wWall .card[data-id="${id}"] .photo`).click(); await page.waitForSelector("#piece.in"); };
  const line = (word) => page.locator("#pieceBody .acts > .wline", { hasText: word }).first().click();
  const sheetGone = () => page.waitForFunction(() => !document.querySelector("#wSheet.in"));
  return { page, context, sent, rec, click, last, piece, line, sheetGone, tab: (name) => page.locator("#wTabs .wtab", { hasText: name }).click() };
}
const png = { name: "mine.jpg", mimeType: "image/jpeg", buffer: jpeg };
const acts = {
  async "a photo chosen, brand, shop and link in Edit"(mode) {
    const t = await open(mode), id = mode === "ck" ? uuid(2) : "ME-A1"; await t.piece(id); await t.line("Edit");
    await t.page.setInputFiles("#wSheetPanel input[type=file]", png);
    await t.page.waitForFunction(() => { const i = document.querySelector("#wSheetPanel .wphoto img"); return i && i.src.startsWith("blob:"); });
    await t.page.locator("#wSheetPanel .wfields input").nth(0).fill("New brand"); await t.page.locator("#wSheetPanel .wfields input").nth(1).fill("New shop");
    await t.page.locator("#wSheetPanel .wfields input[type=url]").fill("example.com/p/9"); await t.click("#wSheetPanel .wfoot .wbar"); await t.sheetGone();
    if (mode === "ck") { const r = await t.rec(id); ok("own photo kept", r.ownPhoto === 1 && /^blob:\d{4,}/.test(r.imageAsset) && r.imageURLString === undefined, r); ok("fields", r.brand === "New brand" && r.store === "New shop" && r.urlString === "https://example.com/p/9", r); }
    else { const b = t.last((x) => x.method === "PUT" && x.path === "/v1/items/" + id).body; ok("own photo sent", b.imageJpegBase64 && b.imageJpegBase64.length > 2000 && b.imageURLString === null, Object.keys(b)); ok("fields", b.brand === "New brand" && b.store === "New shop" && b.urlString === "https://example.com/p/9", b.urlString); }
    return t;
  },
  async "a photo cut in Edit"(mode) {
    const t = await open(mode), id = mode === "ck" ? uuid(2) : "ME-A1"; await t.piece(id); await t.line("Edit");
    await t.page.locator("#wSheetPanel .wphotoacts > .wline").click(); await t.page.waitForSelector(".wcropframe");
    const s = await t.page.locator(".wcropstage").boundingBox(); await t.page.mouse.move(s.x + s.width - 2, s.y + s.height - 2); await t.page.mouse.down(); await t.page.mouse.move(s.x + s.width / 2, s.y + s.height / 2, { steps: 4 }); await t.page.mouse.up();
    await t.click(".wcropacts .wbar"); await t.page.waitForSelector(".wcrop", { state: "detached" });
    const size = await t.page.evaluate(async () => { const i = document.querySelector("#wSheetPanel .wphoto img"); await i.decode(); return [i.naturalWidth, i.naturalHeight]; });
    ok("half the photo", Math.abs(size[0] - 200) < 8 && Math.abs(size[1] - 250) < 8, size);
    await t.click("#wSheetPanel .wfoot .wbar"); await t.sheetGone();
    ok("cut photo written", mode === "ck" ? (await t.rec(id)).ownPhoto === 1 : !!t.last((x) => x.path === "/v1/items/" + id).body.imageJpegBase64);
    return t;
  },
  async "wish granted: her answer, the note, who signed"(mode) {
    const t = await open(mode), id = mode === "ck" ? uuid(1) : "ME-A1"; await t.piece(id); await t.line("Wish granted"); await t.click("#wSheetPanel .wfoot .wbar");
    await t.page.waitForSelector(".wunwrap"); const text = await t.page.locator(".wunwrap").innerText();
    ok("the note", text.includes(mode === "ck" ? "Joyeux anniversaire é" : "Happy birthday Claire") && text.includes("From Mila."), text);
    if (mode === "ck") { const r = await t.rec(id); ok("as the iPhone", r.status === "purchased" && r.reservedBy === ME && r.grantedHow === "gift" && r.receivedFrom === MILA && r.reservedNote === undefined, r); }
    else { const b = t.last((x) => x.path === "/v1/records").body; ok("answer sent", b.saves[0].name === id && b.saves[0].type === "Item" && b.saves[0].mode === "update" && b.saves[0].fields.grantedHow === "gift", b); }
    await t.click(".wukeep"); await t.sheetGone(); return t;
  },
  async "a new list, private, for a wedding, kept with a friend"(mode) {
    const t = await open(mode); await t.click("#wTabs .wplus"); await t.page.locator("#wSheetPanel .wbig").fill("Our day"); await t.click("#wSheetPanel .wvis button", 2);
    await t.click("#wSheetPanel .wlsec > .wline", 0); await t.page.locator("#wSheetPanel .wocc .wchip").nth(1).click(); await t.click("#wSheetPanel .wocc div > .wline"); await t.page.locator("#wSheetPanel .wday").fill("2027-07-04");
    ok("the line", (await t.page.locator("#wSheetPanel .wocline").innerText()) === "A wedding, 4 July 2027.", await t.page.locator("#wSheetPanel .wocline").innerText());
    await t.click("#wSheetPanel .wlsec > .wline"); await t.page.locator("#wSheetPanel .wmpick input").fill("mil"); await t.page.locator("#wSheetPanel .wpickrow", { hasText: "Mila" }).click();
    await t.click("#wSheetPanel .wfoot .wbar"); await t.sheetGone(); await t.page.waitForTimeout(150);
    const day = new Date("2027-07-04T12:00:00+01:00").getTime();
    if (mode === "ck") {
      const l = await t.page.evaluate(() => { const r = [...window.__ck.values()].find((x) => x.recordType === "List" && x.fields.name.value === "Our day"); return Object.fromEntries(Object.entries(r.fields).map(([k, f]) => [k, f.value])); });
      ok("the list", l.isPrivate === 1 && l.friendsOnly === undefined && l.occasion === "wedding" && l.eventDate === day && l.memberIDs[0] === MILA && new RegExp("^" + MILA + "\\|\\d{10}$").test(l.memberSince[0]), l);
      const i = await t.rec(`listinvite-${l.listUUID}-${MILA}`); ok("the invitation", i && i.state === "invited" && i.listName === "Our day" && i.creatorName === "Claire", i);
    } else {
      const l = t.last((x) => x.method === "PUT" && /^\/v1\/lists\/[^/]+$/.test(x.path)).body; ok("the list", l.isPrivate === true && l.friendsOnly === false && l.occasion === "wedding" && l.eventDate === day && l.memberIDs[0] === MILA && Math.abs(l.memberSince[MILA] - NOW) < 1500, l);
      const i = t.last((x) => /\/invites\//.test(x.path)); ok("the invitation", i && i.path.endsWith(MILA) && i.body.creatorName === "Claire", i);
    }
    return t;
  },
  async "her own words for an occasion; a friend added, one removed"(mode) {
    const t = await open(mode); await t.page.waitForTimeout(200);
    if (mode === "ck") { const l = await t.rec(`list-${ME}-${HOME}`); ok("a leave is settled", l.memberIDs.length === 1 && l.memberIDs[0] === JONAS && l.memberSince.length === 1 && !(await t.rec(`listinvite-${HOME}-${LOU}`)), l); }
    await t.tab("Home"); await t.click("#wTabs .wedit"); await t.page.waitForSelector("#wSheetPanel .wpickrow");
    if (mode === "ck") ok("asked, not yet answered", (await t.page.locator("#wSheetPanel .wmember", { hasText: "Jonas" }).innerText()).includes("invited"));
    await t.page.locator("#wSheetPanel .wmember", { hasText: "Jonas" }).locator(".wline").click(); await t.page.waitForTimeout(200);
    const again = t.page.locator("#wSheetPanel .wline", { hasText: "Make it collaborative" }); if (await again.count()) await again.click();
    await t.page.locator("#wSheetPanel .wpickrow", { hasText: "Lou" }).or(t.page.locator("#wSheetPanel .wpickrow").first()).first().click(); await t.page.waitForTimeout(200);
    if (mode === "ck") { const l = await t.rec(`list-${ME}-${HOME}`); ok("members", !l.memberIDs.includes(JONAS) && l.memberIDs.length === 1 && l.name === "Home" && l.createdAt === NOW - 200 * D, l);
      await t.click("#wSheetPanel .wlsec > .wline", 0); } else ok("members sent", t.sent.some((x) => x.method === "DELETE" && x.path.endsWith("/invites/" + JONAS)) && t.sent.some((x) => x.method === "PUT" && /invites/.test(x.path)));
    await t.page.locator("#wSheetPanel .wocc .wchip").nth(3).click(); await t.page.locator("#wSheetPanel .wocown").fill("Graduation"); await t.click("#wSheetPanel .wfoot .wbar"); await t.sheetGone();
    ok("her words", mode === "ck" ? (await t.rec(`list-${ME}-${HOME}`)).occasion === "Graduation" && (await t.rec(`list-${ME}-${HOME}`)).memberIDs.length === 1 : t.last((x) => x.method === "PUT" && /^\/v1\/lists\/[^/]+$/.test(x.path)).body.occasion === "Graduation");
    return t;
  },
  async "she leaves a list shared with her"(mode) {
    const t = await open(mode); await t.tab("Ski trip"); await t.click("#wTabs .wedit"); await t.page.locator("#wSheetPanel .wline", { hasText: "Leave this list" }).click(); await t.click("#wAlert .aok"); await t.sheetGone();
    if (mode === "ck") { const w = await t.rec(`membership-${SKI}-${ME}`), i = await t.rec(uuid(5)); ok("left, her piece home", w.state === "left" && i.listIDs.join() === MAIN && i.isPublic === 1, [w, i.listIDs]); }
    else ok("left", t.last((x) => /\/membership$/.test(x.path)).body.state === "left");
    ok("the tab is gone", !(await t.page.locator("#wTabs").innerText()).includes("Ski trip")); return t;
  },
  async "a list deleted, its wants kept"(mode) {
    const t = await open(mode); await t.tab("Home"); await t.click("#wTabs .wedit"); await t.click("#wSheetPanel .wfoot .wline"); await t.click("#wAlert .aalso"); await t.sheetGone();
    if (mode === "ck") ok("kept", !(await t.rec(`list-${ME}-${HOME}`)) && (await t.rec(uuid(3))).listIDs.join() === MAIN && (await t.rec(uuid(2))).listIDs.join() === MAIN);
    else ok("kept", t.sent.some((x) => x.method === "DELETE" && x.path === "/v1/lists/" + HOME) && !t.sent.some((x) => x.method === "DELETE" && /items/.test(x.path)));
    return t;
  },
  async "a list deleted with its wants"(mode) {
    if (mode !== "ck") return null;
    const t = await open(mode); await t.tab("Home"); await t.click("#wTabs .wedit"); await t.click("#wSheetPanel .wfoot .wline"); await t.click("#wAlert .aok"); await t.sheetGone();
    ok("only those living there alone", !(await t.rec(uuid(3))) && (await t.rec(uuid(2))).listIDs.join() === MAIN); return t;
  },
  async "duplicates: one copy, with its lists, star and note"(mode) {
    if (mode !== "ck") return null;
    const t = await open(mode); await t.click("#wMenu"); await t.click("#wEditProfile"); await t.page.locator("#wSheetPanel .wprow", { hasText: "Clean up" }).click(); await t.page.waitForSelector("#wSheetPanel .wprow i");
    const said = await t.page.locator("#wSheetPanel .wprow i").innerText(), kept = await t.rec(uuid(4));
    ok("one removed", said === "One duplicate removed." && !(await t.rec(uuid(2))), said); ok("the oldest whole", kept.listIDs.includes(HOME) && kept.listIDs.includes(MAIN) && kept.mostWanted === 1 && kept.personalNote === "Size M", kept); return t;
  },
  async "her account deleted"(mode) {
    const t = await open(mode); await t.click("#wMenu"); await t.click("#wEditProfile"); await t.click("#wSheetPanel .wpdanger .wline"); await t.page.locator(".wleavewords").fill("Too many lists"); await t.click(".wleaveacts .wline"); 
    ok("nothing gone before her yes", mode === "ck" ? !!(await t.rec("profile-wtd-claire")) : !t.sent.some((x) => x.method === "DELETE")); await t.click("#wAlert .aok"); await t.sheetGone();
    if (mode === "ck") { const left = await t.page.evaluate(() => [...window.__ck.values()].map((r) => r.recordType + " " + r.recordName)); ok("nothing of hers stays", !left.some((x) => /^(Item|Rewant|Profile|Follow)/.test(x)) && left.filter((x) => x.startsWith("List ")).length === 1, left); ok("why, told", left.some((x) => x.startsWith("Feedback"))); }
    else ok("asked of the server", t.sent.some((x) => x.method === "DELETE" && x.path === "/v1/me") && !(await t.page.evaluate(() => localStorage.getItem("wantd.account.v1"))));
    return t;
  },
  async "her account, the server refusing: nothing pretended"(mode) {
    if (mode === "ck") return null;
    const t = await open(mode, { answer: (m, p) => (m === "DELETE" && p.endsWith("/v1/me") ? { deleted: false, leftovers: ["x"] } : null) });
    await t.click("#wMenu"); await t.click("#wEditProfile"); await t.click("#wSheetPanel .wpdanger .wline"); await t.click(".wleaveacts .wline", 1); await t.click("#wAlert .aok"); await t.page.waitForFunction(() => /reach Wantd/.test(document.querySelector("#wAlert .abody").textContent));
    ok("still signed in", !!(await t.page.evaluate(() => localStorage.getItem("wantd.account.v1")))); return t;
  },
  async "Secret Santa: the name, seen once; leaving"(mode) {
    const t = await open(mode); await t.page.locator("#wPledges .wpledge").click(); await t.page.waitForSelector(".santacard.in"); const text = await t.page.locator(".santacard").innerText();
    ok("the name", /This year, you spoil\s+Mila\./.test(text) && text.includes("Keep it around") && text.includes("Jonas started this Secret Santa."), text);
    ok("the line is gone once seen", (await t.page.locator("#wPledges .wpledge").count()) === 0);
    await t.page.waitForTimeout(3200); await t.click(".santacard .leave"); await t.click("#wAlert .aok"); await t.sheetGone();
    ok("left", t.last((x) => x.path === "/santa-leave").body.me === ME && (await t.page.evaluate((g) => Object.entries(localStorage).some(([k, v]) => k.startsWith("wantd.santa.left._") && k.endsWith(g) && v === "1"), GROUP))); return t;
  },
  async "Secret Santa: a new one"(mode) {
    const t = await open(mode); await t.click("#wMenu"); await t.click("#wSanta"); await t.click("#wSheetPanel .wfoot .wbar"); ok("alone, no draw", await t.page.locator("#wSheetPanel .wfoot .wbar").isDisabled());
    await t.page.locator("#wSheetPanel .wbig").fill("Family"); await t.page.locator("#wSheetPanel .wpickrow").first().click(); await t.page.locator(".wmpick input").fill("marie.dupont@example.com"); await t.page.keyboard.press("Enter");
    await t.page.locator(".santabudget input").fill("1.200,50"); await t.click(".santaday .wline"); await t.click("#wSheetPanel .wfoot .wbar"); await t.page.waitForSelector(".santacard.in");
    const b = t.last((x) => x.path === "/santa-draw").body; ok("the draw", b.by === ME && b.participants[0] === ME && b.participants.length === 2 && b.guests[0].name === "Marie" && b.guests[0].email === "marie.dupont@example.com" && b.budget === 1200.5 && b.currency && b.name === "Family" && b.eventDate > NOW - D, b);
    const amounts = await t.page.evaluate(() => ["1,200", "1.200", "12,5", "0", "abc", "1.2.3", "1 000", "1,234,567", "30"].map((x) => { const v = window.WantdSanta.typedAmount(x); return Number.isNaN(v) ? null : v; }));
    ok("amounts", JSON.stringify(amounts) === JSON.stringify([1200, 1200, 12.5, null, null, null, 1000, null, 30]), amounts); return t;
  },
  async "share: the list alone, the whole profile, the story"(mode) {
    const t = await open(mode); await t.tab("Home"); await t.click("#wShare"); const note = () => t.page.locator(".shnote").innerText();
    ok("the list alone", (await note()) === "Only Home is visible from this link."); await t.page.locator(".shfoot .wbar", { hasText: "Share link" }).click(); await t.page.waitForTimeout(100);
    ok("its link", (await t.page.evaluate(() => navigator.clipboard.readText())) === "https://wantd.sedonatech.uk/@wtd-claire?list=" + HOME.toLowerCase());
    await t.click(".shother"); ok("the whole profile", (await note()) === "This link shares your profile and its public lists.");
    const [file] = await Promise.all([t.page.waitForEvent("download"), t.page.locator(".shfoot .wbar").first().click()]); await file.saveAs((process.env.ACTS_OUT || "/tmp") + `/story-${mode}.jpg`); ok("a story", file.suggestedFilename() === "Wantd.jpg"); return t;
  },
  async "a list changed elsewhere since this page opened"(mode) {
    if (mode === "ck") {
      const t = await open(mode); await t.page.waitForTimeout(200); await t.page.evaluate(() => { const l = [...window.__ck.values()].find((r) => r.fields.name && r.fields.name.value === "Ski trip"); l.recordChangeTag = "x"; }); return t;
    }
    // Lou was added and the list closed on her phone; Jonas has left.
    let later = false; const now = { id: HOME, name: "Home", isMain: false, isPrivate: true, friendsOnly: false, memberIDs: [MILA, JONAS, LOU], memberSince: { [MILA]: NOW - 3 * D, [JONAS]: NOW - 2 * D, [LOU]: NOW - D }, creatorID: ME, createdAt: NOW - 200 * D, occasion: "baby", eventDate: null };
    const t = await open(mode, { answer: (m, p) => (!later || m !== "GET" ? null : p.endsWith("/v1/me/lists") ? { lists: [now], sharedWithMe: [] } : p.endsWith("/memberships") && p.includes(HOME) ? { memberships: [{ memberID: JONAS, at: NOW }] } : null) });
    await t.page.waitForTimeout(200); later = true; await t.tab("Home"); await t.click("#wTabs .wedit"); await t.page.waitForTimeout(400);
    const b = t.last((x) => x.method === "PUT" && x.path === "/v1/lists/" + HOME).body;
    ok("only Jonas goes", b.isPrivate === true && b.memberIDs.join() === [MILA, LOU].join() && b.occasion === "baby", b); return t;
  },
  async "duplicates: the other copy already gone elsewhere"(mode) {
    if (mode !== "ck") return null;
    const t = await open(mode); await t.page.evaluate((id) => window.__ck.delete(id), uuid(4)); await t.click("#wMenu"); await t.click("#wEditProfile"); await t.page.locator("#wSheetPanel .wprow", { hasText: "Clean up" }).click(); await t.page.waitForSelector("#wSheetPanel .wprow i");
    ok("the last copy stays", !!(await t.rec(uuid(2))) && (await t.page.locator("#wSheetPanel .wprow i").innerText()) === "No duplicates found."); return t;
  },
  async "Secret Santa: an answer lost, a server that does not know her circles"(mode) {
    if (mode === "ck") return null;
    let draws = 0;
    const t = await open(mode, { santa: false, answer: (m, p) => (p.endsWith("/santa-draw") ? (draws++, { status: 502, error: "cloud" }) : p.endsWith("/v1/me/santa") ? { status: 404, error: { code: "not_found" } } : p.endsWith("/santa-mine") && !draws ? { none: true } : null) });
    await t.click("#wMenu"); await t.click("#wSanta"); await t.click("#wSheetPanel .wfoot .wbar"); await t.page.locator("#wSheetPanel .wpickrow").first().click(); await t.click("#wSheetPanel .wfoot .wbar"); await t.page.waitForSelector(".santacard.in");
    ok("drawn once", draws === 1, draws); await t.page.goto(`http://127.0.0.1:${port}/feed/?bridge&tab=wishes&lang=en`); await t.page.waitForSelector("#wWall .card"); await t.click("#wMenu"); await t.click("#wSanta"); await t.page.waitForSelector(".santabox", { timeout: 4000 });
    ok("kept after a reload", (await t.page.locator(".santabox").count()) === 1); return t;
  },
  async "Secret Santa: nothing answers, the page read again, never a second draw"(mode) {
    if (mode === "ck") return null;
    let draws = 0, back = false;
    const t = await open(mode, { santa: false, answer: (m, p) => (p.endsWith("/santa-draw") ? (draws++, { status: 502, error: "cloud" }) : p.endsWith("/santa-mine") ? (back ? { target: MILA, round: 1, drawnBy: ME, count: 2 } : { error: "cloud" }) : p.endsWith("/v1/me/santa") ? { status: 404, error: { code: "not_found" } } : null) });
    await t.click("#wMenu"); await t.click("#wSanta"); await t.click("#wSheetPanel .wfoot .wbar"); await t.page.locator("#wSheetPanel .wpickrow").first().click(); const go = t.page.locator("#wSheetPanel .wfoot .wbar"); await go.click();
    await t.page.waitForFunction(() => /did not go through/.test(document.querySelector("#wSheetPanel .wnote").textContent), null, { timeout: 8000 }); await go.click(); await t.page.waitForTimeout(400); ok("not drawn again blind", draws === 1, draws);
    back = true; await t.page.goto(`http://127.0.0.1:${port}/feed/?bridge&tab=wishes&lang=en`); await t.page.waitForSelector("#wPledges .wpledge"); ok("found again", draws === 1); return t;
  },
  async "a piece rewanted: the credit"(mode) {
    if (mode !== "ck") return null;
    const t = await open(mode); await t.piece(uuid(5)); await t.page.waitForSelector(".worigin"); ok("the credit", (await t.page.locator(".worigin").innerText()) === "Rewanted from Mila"); await t.click(".worigin"); await t.page.waitForSelector(".worigin.gone"); ok("gone, said", (await t.page.locator(".worigin").innerText()) === "No longer on Mila's list"); return t;
  },
  async "an empty tab under a price filter"(mode) {
    const t = await open(mode); await t.tab(mode === "ck" ? "Ski trip" : "Ski trip"); if (mode !== "ck") ok("said", (await t.page.locator("#wState").innerText()).startsWith("Nothing in Ski trip yet."), await t.page.locator("#wState").innerText()); return t;
  },
};
const wanted = process.argv[2], jobs = [];
for (const [name, act] of Object.entries(acts)) for (const mode of ["bridge", "ck"]) if (!wanted || name.includes(wanted)) jobs.push(async () => {
  let t = null; try { t = await act(mode); } catch (e) { ok(`${mode}: ${name}: ${String(e.message).split("\n")[0]}`, false); } if (t) await t.context.close();
});
await Promise.all(Array.from({ length: 5 }, async () => { while (jobs.length) await jobs.shift()(); }));
await browser.close(); await close();
console.log(`web acts: ${passed} right, ${failures} wrong`);
process.exit(failures ? 1 : 0);
