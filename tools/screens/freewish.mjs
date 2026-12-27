// A wish written by hand, with no shop link (SED-1116), played in a real
// browser against made-up data: the add sheet's way in, the hints that keep
// Add to wishlist shut, what is sent to the bridge (no link, her own photo,
// a price only when she gives one), the card on her wall, and a friend's
// wish reserved from the black bar. No network, no production.
//   node tools/screens/freewish.mjs [folder for pictures]
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { serve } from "./server.mjs";
import { answer, SESSION, photo } from "./fixtures.mjs";

const { port, close } = await serve(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../.."));
const out = process.argv[2] || null; if (out) fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
let bad = 0;
const check = (name, ok, more = "") => { if (!ok) bad += 1; console.log((ok ? "ok   " : "FAIL ") + name + (ok ? "" : "  " + more)); };
const PHONE = { width: 390, height: 844 };
// A small photo of her own, as her picker would hand it.
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAAAUElEQVR42u3PQQkAAAgEsOsfwCSGMJYRfAuDFVim67UICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICFwWJkoh8DsiF6YAAAAASUVORK5CYII=", "base64");

async function open(start, fixtures = {}) {
  const context = await browser.newContext({ viewport: PHONE, locale: "en-GB", hasTouch: true, deviceScaleFactor: 2 });
  const errors = [], puts = [];
  await context.route("**/*", (route) => {
    const req = route.request(), u = req.url();
    if (u.startsWith("https://img.fixture.test/")) return route.fulfill({ status: 200, contentType: "image/svg+xml", body: photo(u) });
    let body = null; try { body = req.postDataJSON(); } catch (e) {}
    if (req.method() === "PUT" && u.includes("/__bridge/v1/items/")) puts.push(body);
    const a = answer(req.method(), u, fixtures, body);
    if (a) return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(a) });
    if (u.startsWith(`http://127.0.0.1:${port}/`)) return route.continue();
    return route.abort();
  });
  await context.addInitScript((s) => localStorage.setItem("wantd.account.v1", JSON.stringify(s)), SESSION);
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(`http://127.0.0.1:${port}${start}${start.includes("?") ? "&" : "?"}lang=en`);
  return { page, context, errors, puts, wait: (ms) => page.waitForTimeout(ms), pic: (name) => out && page.screenshot({ path: path.join(out, name + ".png") }) };
}
const text = (t, sel) => t.page.locator(sel).first().innerText().catch(() => "");

// ---- Her own wish: from the add sheet to her wall.
for (const priced of [false, true]) {
  const t = await open("/feed/?tab=wishes"), n = (s) => `add a wish${priced ? " with a price" : ""}: ${s}`;
  await t.page.locator("#wWall .card").first().waitFor();
  await t.page.click("#wAdd"); await t.page.locator("#wSheet.in").waitFor();
  await t.page.click("#wSheetPanel .wwish"); await t.page.locator("#wSheetPanel .wphotoadd").waitFor(); await t.wait(400);
  check(n("the link and the shop are gone"), await t.page.locator("#wSheetPanel .wcap input").evaluateAll((xs) => xs.every((x) => x.offsetParent === null)));
  check(n("the subtitle says she writes it"), (await text(t, "#wSheetPanel .wsub")) === "Write it yourself");
  const addBar = t.page.locator("#wSheetPanel .wfoot .wbar");
  check(n("no name: shut, \"Write your wish.\""), await addBar.isDisabled() && (await text(t, "#wSheetPanel .wfoot .wnote")) === "Write your wish.");
  await t.page.fill("#wSheetPanel .wfields textarea", "A weekend in Kyoto");
  check(n("no photo: shut, \"Every want needs its photo.\""), await addBar.isDisabled() && (await text(t, "#wSheetPanel .wfoot .wnote")) === "Every want needs its photo.");
  await t.page.setInputFiles("#wSheetPanel input[type=file]", { name: "kyoto.png", mimeType: "image/png", buffer: PNG });
  await t.page.locator("#wSheetPanel .wphoto img").waitFor(); await t.wait(200);
  check(n("photo and name: open, nothing said"), !(await addBar.isDisabled()) && (await text(t, "#wSheetPanel .wfoot .wnote")) === "");
  const amount = "#wSheetPanel input[inputmode=decimal]";
  await t.page.fill(amount, "abc");
  check(n("a price that is not one: shut, \"This price looks wrong.\""), await addBar.isDisabled() && (await text(t, "#wSheetPanel .wfoot .wnote")) === "This price looks wrong.");
  await t.page.fill(amount, priced ? "900" : "");
  check(n("open again"), !(await addBar.isDisabled()));
  await t.pic(`add-wish${priced ? "-priced" : ""}`);
  await addBar.click(); await t.page.locator("#wSheet.in").waitFor({ state: "detached", timeout: 3000 }).catch(() => {}); await t.wait(600);
  const b = t.puts[0] || {};
  check(n("one piece sent to the bridge"), t.puts.length === 1, JSON.stringify(t.puts.length));
  check(n("with no link"), b.urlString === "", JSON.stringify(b.urlString));
  check(n("with her own photo, no shop photo"), !!b.imageJpegBase64 && b.imageURLString == null);
  check(n("no store, no brand"), b.store === undefined && b.brand === undefined);
  check(n(priced ? "its price, in her money" : "no price at all"), priced ? b.priceAmount === 900 && b.priceCurrency === "GBP" : b.priceAmount === undefined && b.priceCurrency === undefined && b.priceText == null, JSON.stringify([b.priceAmount, b.priceCurrency, b.priceText]));
  check(n("her words"), b.name === "A weekend in Kyoto");
  check(n("no error on the page"), !t.errors.length, t.errors.join(" | "));
  await t.context.close();
}

// ---- Her wish on her wall and in its edit.
{
  const t = await open("/feed/?tab=wishes", { freeWish: true }), n = (s) => `her wish: ${s}`;
  const card = t.page.locator('#wWall .card[data-id="ME-W1"]');
  await card.waitFor(); await t.wait(300);
  check(n("no shop line on its card"), (await card.locator(".shop").count()) === 0);
  check(n("never \"Price to check\""), !(await card.innerText()).includes("Price to check"));
  // No blank space (Agathe, 27/12/2026): the caption is its name alone.
  check(n("its caption is its name alone, no empty line"), await card.locator(".text").evaluate((t) => t.children.length === 1 && t.firstElementChild.className === "name"));
  check(n("its total counts only the priced pieces"), (await text(t, "#wTotal")).includes("9 wants"), await text(t, "#wTotal"));
  await card.locator(".photo").click(); await t.page.locator("#piece.in").waitFor(); await t.wait(300);
  check(n("no Shop on its cartel"), (await t.page.locator("#pieceBody .acts a.shop").count()) === 0);
  await t.page.click("#pieceBody .acts > .wline:nth-of-type(1)"); await t.page.locator("#wSheet.in").waitFor(); await t.wait(300);
  const labels = await t.page.locator("#wSheetPanel .wlabel").allInnerTexts();
  check(n("edit: Your wish, Price, if you like, Details; no Brand, Store, link"), labels.includes("Your wish") && labels.includes("Price, if you like") && labels.includes("Details") && !labels.includes("Brand") && !labels.includes("Store") && !labels.includes("Original link"), labels.join(","));
  const save = t.page.locator("#wSheetPanel .wfoot .wbar");
  check(n("edit: saves with no price"), !(await save.isDisabled()));
  await save.click(); await t.wait(600);
  const b = t.puts[0] || {};
  check(n("edit: still no link, no price"), b.urlString === "" && b.priceAmount === undefined, JSON.stringify([b.urlString, b.priceAmount]));
  check(n("no error on the page"), !t.errors.length, t.errors.join(" | "));
  await t.context.close();
}

// ---- A friend's wish: the black bar reserves it.
for (const [id, want, soft, shut, pot] of [["V0001-W1", "Reserve this gift", false, false, false], ["V0001-W2", "Reserved by you. Tap to undo", true, false, true], ["V0001-W3", "Already reserved", true, true, false]]) {
  const t = await open("/feed/?tab=friends&u=wtd-mila", { freeWish: true }), n = (s) => `a friend's wish ${id}: ${s}`;
  await t.page.locator(`#vWall .card[data-id="${id}"]`).waitFor(); await t.wait(300);
  const parts = await t.page.locator(`#vWall .card[data-id="${id}"] .text`).evaluate((x) => [...x.children].map((c) => c.className).join(","));
  check(n(`its card says its name${pot ? " and its price" : " alone"}`), parts === (pot ? "name,pricerow" : "name"), parts);
  await t.page.click(`#vWall .card[data-id="${id}"] .photo`); await t.page.locator("#piece.in").waitFor(); await t.wait(500);
  const barEl = t.page.locator("#pieceBody .acts .freserve");
  check(n(`the bar says "${want}"`), (await barEl.innerText()) === want, await barEl.innerText());
  check(n(soft ? "soft" : "black"), (await barEl.evaluate((x) => x.classList.contains("soft"))) === soft);
  check(n(shut ? "shut" : "open"), (await barEl.isDisabled()) === shut);
  check(n("no Shop"), (await t.page.locator("#pieceBody a.shop").count()) === 0);
  const lines = await t.page.locator("#pieceBody .flines").innerText();
  check(n("no reserve line repeated under it"), !/Reserve this gift|Reserved by you|Already reserved|Someone has reserved/.test(lines), lines);
  check(n("Also want this, Share"), lines.includes("Also want this") && lines.includes("Share"));
  check(n(pot ? "a group gift, it has a price" : "no group gift without a price"), ((await t.page.locator("#pieceBody .fpot").innerText()).trim().length > 0) === pot);
  if (id === "V0001-W1") {
    await barEl.click(); await t.page.locator("#wAlert:not([hidden])").waitFor();
    check(n("the reservation is confirmed first"), (await text(t, "#wAlert .atitle")) === "Reserve this gift?");
    await t.pic("friend-wish-confirm");
  }
  check(n("no error on the page"), !t.errors.length, t.errors.join(" | "));
  await t.context.close();
}

await browser.close(); await close();
console.log(bad ? `${bad} FAILED` : "ALL GOOD");
process.exit(bad ? 1 : 0);
