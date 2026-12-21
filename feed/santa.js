// Secret Santa on the web, as on the iPhone (SantaHubView, SantaSetupSheet,
// SantaRevealView): her circles, a new one, the name. The names are drawn on
// the server, which only ever answers with the asker's own. Read the first
// time she opens it (wishes.js, openSanta).
(function () {
"use strict";

let K = null, W = null, el = null;
const key = (what, group) => K.key(what, group);
const day = (ms) => new Intl.DateTimeFormat(K.locale, { day: "numeric", month: "long" }).format(new Date(ms));
const guestName = (target) => (String(target).startsWith("guest:") ? String(target).split(":").slice(2).join(":") : null);
const failed = () => K.alertBox(W.didNotGo, W.checkConn, W.ok, async () => {}, { cancelLabel: W.cancel });

/// A draw, sent once: an answer that never came is asked about before
/// anything is drawn again, or every guest would be written to twice with
/// another name. The round it left from is written in this browser before it
/// leaves, a new circle with it, so that a page closed or read again still
/// knows. Null when nothing is known to be drawn.
async function drawn(body, from, circle) {
  const g = body.group, me = K.me.id, mark = key("from", g), tried = K.get(mark), base = tried == null ? from : Number(tried) || 0;
  // What stands on the server: a round after that one, none (null), or an
  // error thrown when it cannot say.
  const standing = async () => {
    const r = await K.post("/santa-mine", { listUUID: g, me });
    if (r && r.target) return (r.round || 1) > base ? { target: r.target, round: r.round || 1, count: r.count, unsent: [] } : null;
    if (r && (r.none || r.left)) return null;
    throw new Error("santa unknown");
  };
  const done = (out) => { K.del(mark); return K.me.id === me ? out : null; };
  if (tried != null) { let was; try { was = await standing(); } catch (e) { return null; } if (was) return done(was); }
  if (K.me.id !== me) return null;
  K.set(mark, String(base)); if (circle) keep(Object.assign({ trying: true }, circle));
  try { const out = await K.post("/santa-draw", body); if (out && out.target) return done(out); } catch (e) {}
  for (const pause of [900, 2500]) {
    await new Promise((r) => setTimeout(r, pause));
    try { const was = await standing(); if (was) return done(was); } catch (e) {}
  }
  return null;
}
/// The sheet she drew from is still the one before her.
const before = (node) => node.isConnected && document.getElementById("wSheet").classList.contains("in");
const keep = (d) => K.kept((all) => [Object.assign({}, d, { at: Date.now() })].concat(all.filter((x) => x.group !== d.group)));
const drop = (group) => K.kept((all) => all.filter((x) => x.group !== group));

// ---------------------------------------------------------------------------
// Her circles.
// ---------------------------------------------------------------------------
function hub() {
  K.openSheet((panel) => {
    panel.classList.add("santa");
    const head = el("div", "whead left");
    head.append(el("h2", "santatitle", W.santaTitle), el("p", "wsub", W.santaRule));
    const list = el("div", "santalist"), foot = el("div", "wfoot");
    foot.appendChild(K.bar(W.santaStart, setup));
    panel.append(head, list, foot);
    const links = new Map(), asked = new Set();
    const draw = () => {
      if (!list.isConnected) return;
      list.innerHTML = "";
      if (!K.me.santa.length) list.appendChild(el("p", "wocline", W.santaNone));
      for (const d of K.me.santa) list.appendChild(circle(d));
    };
    const circle = (d) => {
      const box = el("section", "santabox");
      const parts = [W.santaOfYou(Number(K.get(key("count", d.group))) || d.count)];
      if (d.budget) parts.push(W.santaAround(K.money(d.budget, d.currency || "EUR")));
      if (d.eventDate) parts.push(W.santaFor(day(d.eventDate)));
      box.append(el("h3", null, d.name || W.santaCircle), el("p", "wsmall", parts.join(" · ")), K.quietLine(W.santaWho, () => reveal(d.group)));
      if (d.drawnBy !== K.me.id) return box;
      const guests = links.get(d.group) || [];
      if (guests.length) {
        const sec = el("div", "santalinks"); sec.appendChild(el("p", "wsmall", W.santaLinks));
        for (const g of guests) {
          const row = el("div", "wmember"), send = K.quietLine(W.share, async () => {
            const words = W.santaWaiting;
            if (navigator.share && matchMedia("(pointer: coarse)").matches) { try { await navigator.share({ text: words, url: g.url }); } catch (e) {} return; }
            try { await navigator.clipboard.writeText(words + "\n" + g.url); } catch (e) { return; }
            send.textContent = W.copied; setTimeout(() => { send.textContent = W.share; }, 1800);
          });
          row.append(el("span", null, g.name), send); sec.appendChild(row);
        }
        box.appendChild(sec);
      }
      const again = K.quietLine(W.santaAgain, () => K.alertBox(W.santaAgainAsk, W.santaAgainBody, W.santaAgain, async () => {
        again.textContent = W.santaDrawing; again.disabled = true;
        const out = await drawn(Object.assign({ group: d.group, by: K.me.id, lang: K.lang }, named(d)), d.round);
        again.textContent = W.santaAgain; again.disabled = false;
        if (!out) throw new Error(W.didNotGo + ". " + W.checkConn);
        d.round = out.round || d.round + 1; if (K.kept().some((x) => x.group === d.group)) keep(d); if (out.count) K.set(key("count", d.group), String(out.count));
        setTimeout(() => told(out.unsent, () => { if (before(list)) reveal(d.group); }), 0);
      }), true);
      const end = K.quietLine(W.delete, () => K.alertBox(W.santaDeleteAsk, W.santaDeleteBody, W.delete, async () => {
        const out = await K.post("/santa-delete", { group: d.group, by: K.me.id }).catch(() => null);
        if (!out || out.ok !== true) throw new Error(W.didNotGo + ". " + W.checkConn);
        K.me.santa = K.me.santa.filter((x) => x.group !== d.group); drop(d.group);
        for (const what of ["seen", "count", "target"]) K.del(key(what, d.group));
        K.repaint(); draw();
      }), true);
      box.append(again, end);
      return box;
    };
    // The circles she drew may hold guests: their links.
    const collect = () => { for (const d of K.me.santa) if (d.drawnBy === K.me.id && !asked.has(d.group)) {
      asked.add(d.group);
      K.post("/santa-links", { group: d.group, by: K.me.id }).then((r) => { if (r && Array.isArray(r.links)) { links.set(d.group, r.links.filter((l) => l.name && /^https:\/\//.test(l.url || ""))); draw(); } }).catch(() => {});
    } };
    draw(); collect();
    K.draws().then((all) => { K.me.santa = all; K.repaint(); draw(); collect(); }).catch(() => {});
  });
}
const named = (d) => { const o = {}; if (d.name) o.name = d.name; if (d.budget) { o.budget = d.budget; o.currency = d.currency || "EUR"; } if (d.eventDate) o.eventDate = d.eventDate; return o; };
/// Never a silent miss: an address Wantd could not write to is told before the reveal.
function told(unsent, then) {
  if (!Array.isArray(unsent) || !unsent.length) { then(); return; }
  K.alertBox(W.santaUnsent(unsent.join(", ")), W.santaUnsentBody, W.ok, async () => { setTimeout(then, 0); }, { cancelLabel: W.cancel, onCancel: async () => { setTimeout(then, 0); } });
}

// ---------------------------------------------------------------------------
// A new one: name the circle, gather it, an amount, a day, one act.
// ---------------------------------------------------------------------------
/// An amount as she types it, comma or point; three figures after the mark
/// are thousands (TypedAmount, the same on every device). NaN when it is none.
function typedAmount(text) {
  const t = String(text).replace(/\s/g, "");
  let n = t.replace(/[.,]/g, "");
  if (!/^[1-9]\d{0,2}([.,]\d{3})+$/.test(t)) {
    const at = Math.max(t.lastIndexOf(","), t.lastIndexOf("."));
    if (at >= 0) { const whole = t.slice(0, at); if (whole.includes(t[at])) return NaN; n = whole.replace(/[.,]/g, "") + "." + t.slice(at + 1); }
  }
  const v = /^\d*\.?\d*$/.test(n) && /\d/.test(n) ? Number(n) : NaN;
  return v > 0 && v <= 999999 ? v : NaN;
}
/// "marie.dupont@gmail.com" gives "Marie"; empty when nothing reads as a name.
function firstName(email) {
  const w = String(email).split("@")[0].split(/[^\p{L}]+/u).filter(Boolean)[0] || "";
  return w.length < 2 ? "" : w[0].toUpperCase() + w.slice(1).toLowerCase();
}
function setup() {
  K.openSheet((panel) => {
    panel.classList.add("santa");
    const group = crypto.randomUUID().toUpperCase();   // kept: a second try never draws a second circle
    const picked = [], guests = []; let eventDate = null, busy = false;
    const head = el("div", "whead left"); head.append(el("h2", "wtitle", W.secretSanta), el("p", "wsub", W.santaSetupRule));
    const name = K.textInput("", W.santaNamePrompt, { caps: "sentences" }); name.className = "wbig quiet"; name.maxLength = 40; name.setAttribute("aria-label", W.santaCircle);
    const sec = el("section", "wlsec"), rows = el("div", "santarows"), err = el("p", "wsmall");
    const picker = K.memberPicker({ prompt: W.santaMemberOrEmail, out: () => [K.me.id, K.FOUNDER].concat(picked.map((p) => p.o)),
      onPick: (p) => { err.textContent = ""; picked.push(p); draw(); },
      onGuest: (email) => { if (guests.some((g) => g.email === email)) { err.textContent = W.santaAlready(email); return; } err.textContent = ""; guests.push({ email, name: firstName(email) }); draw(); } });
    const draw = () => {
      rows.innerHTML = ""; const you = el("div", "wmember"); you.appendChild(el("span", null, W.santaYou)); rows.appendChild(you);
      for (const p of picked) { const r = el("div", "wmember"); r.append(el("span", null, p.n || p.h), el("i", null, "@" + p.h), K.quietLine(W.remove, () => { picked.splice(picked.indexOf(p), 1); draw(); }, true)); rows.appendChild(r); }
      for (const g of guests) {
        const r = el("div", "wmember"), i = K.textInput(g.name, W.santaFirstName, { caps: "words" }); i.maxLength = 30; i.setAttribute("aria-label", W.santaFirstName);
        i.addEventListener("input", () => { g.name = i.value; ready(); });
        r.append(i, el("i", null, W.santaByEmail), K.quietLine(W.remove, () => { guests.splice(guests.indexOf(g), 1); draw(); }, true), el("small", null, g.email)); rows.appendChild(r);
      }
      ready(); if (picker.isConnected) picker.redraw();
    };
    sec.append(el("div", "wsmall", W.santaTheCircle), rows, picker, el("p", "wsmall", W.santaJoin), err);
    const budget = K.textInput("", W.santaBudget, {}); budget.inputMode = "decimal"; budget.maxLength = 10; budget.setAttribute("aria-label", W.santaBudget);
    const cap = el("label", "wcap santabudget"); cap.append(budget, el("span", "wppre", K.viewer));
    const dayBox = el("div", "santaday");
    const drawDay = () => { dayBox.innerHTML = ""; if (eventDate == null) dayBox.appendChild(K.quietLine(W.santaSetDay, () => { eventDate = new Date().setHours(12, 0, 0, 0); drawDay(); })); else dayBox.append(K.dayField(eventDate, (ms) => { eventDate = ms; }, Date.now()), K.quietLine(W.santaNoDay, () => { eventDate = null; drawDay(); }, true)); };
    const foot = el("div", "wfoot"), note = el("div", "wnote");
    const go = K.bar(W.santaDraw, async () => {
      if (busy || go.disabled) return; busy = true; go.disabled = true; go.textContent = W.santaDrawing; note.textContent = "";
      const amount = typedAmount(budget.value), d = { group, name: name.value.trim() || null, round: 1, budget: amount > 0 ? amount : null, currency: amount > 0 ? K.viewer : null, eventDate, drawnBy: K.me.id, count: 1 + picked.length + guests.length };
      const body = Object.assign({ group, by: K.me.id, lang: K.lang, participants: [K.me.id].concat(picked.map((p) => p.o)) }, named(d));
      if (guests.length) body.guests = guests.map((g) => ({ name: g.name.trim(), email: g.email }));
      const out = await drawn(body, 0, d);
      busy = false; go.textContent = W.santaDraw; ready();
      if (!out) { note.textContent = W.didNotGo + ". " + W.checkConn; return; }
      d.round = out.round || 1; d.count = out.count || d.count; K.set(key("count", group), String(d.count));
      K.me.santa = [d].concat(K.me.santa.filter((x) => x.group !== group)); keep(d); K.repaint();
      // She closed the sheet meanwhile: the name waits on her page.
      told(out.unsent, () => { if (before(go)) reveal(group); });
    });
    const ready = () => { go.disabled = busy || picked.length + guests.length < 1 || guests.some((g) => !g.name.trim()); };
    foot.append(note, go); draw(); drawDay();
    panel.append(head, name, sec, cap, el("p", "wsmall center", W.santaBudgetHint), dayBox, foot);
  });
}

// ---------------------------------------------------------------------------
// The name: a cobalt card, the drawn name inking itself in.
// ---------------------------------------------------------------------------
function reveal(group) {
  K.openSheet((panel) => {
    panel.classList.add("santaname");
    const card = el("div", "santacard"); panel.appendChild(card);
    card.appendChild(el("p", "mark", "Wantd."));
    (async () => {
      // A draw read straight after its own write can miss it: asked again,
      // quietly, before alarming anyone.
      let mine = null;
      for (const pause of [0, 700, 1600]) {
        if (pause) await new Promise((r) => setTimeout(r, pause));
        try { const r = await K.post("/santa-mine", { listUUID: group, me: K.me.id }); if (r.left) { gone(group); K.closeSheet(); return; } if (r.target) { mine = r; break; } } catch (e) {}
        if (!card.isConnected) return;
      }
      if (!card.isConnected) return;
      if (!mine) { K.closeSheet(); failed(); return; }
      const guest = guestName(mine.target), people = await K.peopleOf([guest ? null : mine.target, mine.drawnBy !== K.me.id ? mine.drawnBy : null].filter(Boolean)).catch(() => null);
      if (!card.isConnected) return;
      // Who it is could not be read: the name is not seen, and stays called out.
      if (!people && !guest) { K.closeSheet(); failed(); return; }
      const target = guest ? null : people.find((p) => p.o === mine.target), organizer = (people || []).find((p) => p.o === mine.drawnBy);
      // Seen only once truly seen.
      const d = K.me.santa.find((x) => x.group === group);
      K.set(key("seen", group), String(mine.round || (d && d.round) || 1)); K.set(key("target", group), String(mine.target)); if (mine.count) K.set(key("count", group), String(mine.count));
      K.repaint();
      const name = guest || (target && (target.n || target.h)) || W.someMember, chapter = mine.name || W.santaTitle;
      const lines = [mine.budget ? W.santaAroundLine(K.money(mine.budget, mine.currency || "EUR")) : "", mine.eventDate ? W.santaForLine(day(mine.eventDate)) : ""].filter(Boolean).join(" ");
      const words = el("div", "words"), foot = el("div", "foot");
      words.append(el("p", "chapter", chapter.endsWith(".") ? chapter : chapter + "."), el("p", "year", W.santaThisYear), el("p", "name", name + "."));
      if (lines) words.appendChild(el("p", "lines", lines));
      foot.appendChild(el("p", "hush", W.santaHush));
      if (target) { const open = el("button", "open", W.santaOpenList); open.type = "button"; open.addEventListener("click", () => { K.closeSheet(); setTimeout(() => K.visit(target.h), 60); }); foot.appendChild(open); }
      foot.appendChild(K.quietLine(target ? W.santaLater : W.santaKeep, () => K.closeSheet()));
      // Whoever does not know the organizer, or is not part of this, leaves
      // in one tap; whoever had her gets her name instead (SED-870).
      if (mine.drawnBy && mine.drawnBy !== K.me.id) {
        const out = el("button", "leave"); out.type = "button";
        out.append(W.santaStarted((organizer && (organizer.n || "@" + organizer.h)) || W.santaOrganizer) + " ", el("u", null, W.santaLeaveIt));
        out.addEventListener("click", () => K.alertBox(W.santaLeaveAsk, W.santaLeaveBody, W.leave, async () => {
          const r = await K.post("/santa-leave", { group, me: K.me.id }).catch(() => null);
          if (!r || r.ok !== true) throw new Error(W.didNotGo + ". " + W.checkConn);
          gone(group); K.closeSheet();
        }));
        foot.appendChild(out);
      }
      card.append(words, foot); requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add("in")));
    })();
  });
}
function gone(group) { K.set(key("left", group), "1"); drop(group); K.me.santa = K.me.santa.filter((x) => x.group !== group); K.repaint(); }

window.WantdSanta = { open(kit, group) { K = kit; W = kit.W; el = kit.el; if (group) reveal(group); else hub(); }, typedAmount, firstName };
})();
