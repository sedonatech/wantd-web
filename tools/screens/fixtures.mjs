// Made-up data for the screenshot run: a member signed in by email (the
// bridge's session, as account.js keeps it), her wants and lists, three
// friends, a feed, her activity. Nothing here is a real member, a real shop
// page or a real photo; every answer the page asks of the worker
// (/__api/...) or of the bridge (/__bridge/...) comes from this file, and
// every other address is refused, so the run never reaches production.

export const NOW = Date.UTC(2026, 11, 16, 12, 0, 0);
const H = 36e5, D = 24 * H;

export const ME = "_" + "5c1e".padEnd(32, "0");
const owner = (n) => "_" + String(n).padStart(4, "0").padEnd(32, "f");
const MILA = owner(1), JONAS = owner(2), INES = owner(3), LOU = owner(4), SAM = owner(5), NOOR = owner(6);

/// The session account.js reads from localStorage (wantd.account.v1).
export const SESSION = { session: "fixture-session", ownerID: ME, via: "email" };

const PALETTE = ["#E9E1D6", "#D9E2EC", "#E8D9DF", "#DCE6DA", "#EFE6CF", "#DAD7EA", "#E3DED8", "#D6E4E4"];
const SHAPES = ["coat", "bag", "bottle", "vase", "shoe", "glasses", "candle", "scarf"];
/// A photo: a soft ground and a plain shape, drawn here (never a shop's picture).
export function photo(name) {
  const k = [...name].reduce((a, c) => a + c.charCodeAt(0), 0);
  const bg = PALETTE[k % PALETTE.length], shape = SHAPES[k % SHAPES.length];
  const ink = "#3B3B40";
  const body = {
    coat: '<path d="M150 70 L250 70 L300 130 L280 330 L120 330 L100 130 Z" fill="ink"/>',
    bag: '<rect x="110" y="150" width="180" height="160" rx="16" fill="ink"/><path d="M160 150 Q200 70 240 150" stroke="ink" stroke-width="12" fill="none"/>',
    bottle: '<rect x="160" y="140" width="80" height="180" rx="20" fill="ink"/><rect x="180" y="100" width="40" height="44" fill="ink"/>',
    vase: '<path d="M170 90 L230 90 L230 130 Q300 200 250 320 L150 320 Q100 200 170 130 Z" fill="ink"/>',
    shoe: '<path d="M90 260 L170 200 L230 240 L310 250 Q320 300 300 310 L90 310 Z" fill="ink"/>',
    glasses: '<circle cx="150" cy="200" r="46" fill="ink"/><circle cx="250" cy="200" r="46" fill="ink"/><rect x="190" y="190" width="20" height="10" fill="ink"/>',
    candle: '<rect x="150" y="160" width="100" height="150" rx="10" fill="ink"/><path d="M200 110 Q215 135 200 150 Q185 135 200 110" fill="#C8A060"/>',
    scarf: '<path d="M120 90 L280 90 L280 140 L220 330 L180 330 L240 140 L120 140 Z" fill="ink"/>',
  }[shape].replace(/ink/g, ink);
  // A light falling from the top left, so the picture reads as a photo (and
  // weighs what one does: the carousel drops a file under 2 kB as broken).
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><defs><linearGradient id="l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".08"/></linearGradient></defs><rect width="400" height="400" fill="${bg}"/><rect width="400" height="400" fill="url(#l)"/>${body}</svg>`;
}
const img = (id) => `https://img.fixture.test/${id}.svg`;

// The pieces: [id, name, brand, store, amount, currency, host]
const PIECES = [
  ["A1", "Double-faced wool coat", "Arket", "Arket", 290, "GBP", "arket.com"],
  ["A2", "Leather tote bag", "Polène", "Polène", 420, "EUR", "polene-paris.com"],
  ["A3", "Eau de parfum 50 ml", "Le Labo", "Liberty", 195, "GBP", "libertylondon.com"],
  ["A4", "Glazed ceramic vase", "HAY", "Selfridges", 85, "GBP", "selfridges.com"],
  ["A5", "Suede loafers", "Sézane", "Sézane", 175, "EUR", "sezane.com"],
  ["A6", "Tortoiseshell sunglasses", "Celine", "Net-a-Porter", 360, "GBP", "net-a-porter.com"],
  ["A7", "Fig scented candle", "Diptyque", "Diptyque", 62, "GBP", "diptyqueparis.com"],
  ["A8", "Cashmere scarf", "COS", "COS", 135, "GBP", "cos.com"],
];
const LIST_MAIN = "1A1A1A1A-0000-4000-8000-000000000001", LIST_HOME = "1A1A1A1A-0000-4000-8000-000000000002", LIST_BDAY = "1A1A1A1A-0000-4000-8000-000000000003";

/// A wish written by hand (SED-1116): no link, her own photo, no price.
const myWish = () => ({ id: "ME-W1", name: "A weekend in Kyoto", urlString: "", ownPhoto: true, imageAssetURL: img("me-w1"), imageCandidateURLs: [],
  addedAt: NOW - D, listIDs: [LIST_MAIN], ownerID: ME, sortIndex: -1, status: "available", personalNote: "Early April, for the cherry blossom", alsoWantedBy: [] });
/// Her wants, as the bridge sends them (account.js itemOf reads these names).
/// `wish`: her wish with no link stands first (fixtures option freeWish).
function myItems(wish = false) {
  return (wish ? [myWish()] : []).concat(PIECES.map(([id, name, brand, store, amount, cur, host], i) => ({
    id: "ME-" + id, name, brand, store, priceAmount: amount, priceCurrency: cur, priceText: undefined,
    urlString: `https://${host}/p/${id.toLowerCase()}`, imageURLString: img("me-" + id), imageCandidateURLs: [],
    addedAt: NOW - (i + 1) * 3 * D, listIDs: i % 3 === 1 ? [LIST_MAIN, LIST_HOME] : i % 3 === 2 ? [LIST_MAIN, LIST_BDAY] : [LIST_MAIN],
    ownerID: ME, sortIndex: i, status: "available", personalNote: i === 0 ? "Size M, the camel one" : undefined, mostWanted: i === 1,
    alsoWantedBy: [],
  })));
}
function myLists() {
  return [
    { id: LIST_MAIN, name: "Wishlist", isMain: true, isPrivate: false, memberIDs: [], creatorID: ME, createdAt: NOW - 300 * D },
    { id: LIST_HOME, name: "Home", isMain: false, isPrivate: false, memberIDs: [], creatorID: ME, createdAt: NOW - 200 * D },
    { id: LIST_BDAY, name: "Birthday", isMain: false, isPrivate: true, friendsOnly: true, memberIDs: [], creatorID: ME, createdAt: NOW - 100 * D },
  ];
}
const PEOPLE = {
  [ME]: { h: "wtd-claire", n: "Claire" },
  [MILA]: { h: "wtd-mila", n: "Mila", b: Date.UTC(1996, 11, 28) },
  [JONAS]: { h: "wtd-jonas", n: "Jonas", b: Date.UTC(1993, 4, 3) },
  [INES]: { h: "wtd-ines", n: "Inès" },
  [LOU]: { h: "wtd-lou", n: "Lou" },
  [SAM]: { h: "wtd-sam", n: "Sam" },
  [NOOR]: { h: "wtd-noor", n: "Noor" },
};
const rawProfile = (o) => ({ ownerID: o, handle: PEOPLE[o].h, displayName: PEOPLE[o].n, avatarURL: null, avatarEmoji: null, birthday: PEOPLE[o].b || null });
const person = (o) => ({ o, h: PEOPLE[o].h, n: PEOPLE[o].n, fr: 4, fg: 6, b: PEOPLE[o].b || null });

/// Somebody's pieces in the worker's index shape (the feed, a member page).
function indexItems(o, prefix, count, offset = 0) {
  return PIECES.slice(offset, offset + count).map(([id, name, brand, store, amount, cur, host], i) => ({
    id: prefix + id, n: name, b: brand, s: store, pa: amount, pc: cur, u: `https://${host}/p/${prefix.toLowerCase()}${id.toLowerCase()}`,
    i: img(prefix + id), at: NOW - (i + 1) * 5 * H, o, aw: [], ar: 1, l: [],
  }));
}
const FEED_OWNERS = [MILA, JONAS, INES, LOU, SAM, NOOR];
function feed() {
  const items = [];
  FEED_OWNERS.forEach((o, k) => { for (const it of indexItems(o, "F" + k + "-", 8)) items.push(it); });
  const profiles = {}; for (const o of FEED_OWNERS) profiles[o] = { h: PEOPLE[o].h, n: PEOPLE[o].n };
  return { v: 2, items, profiles };
}
/// Thirty photos to touch, each with the worker's mark.
const startWall = () => [0, 1, 2, 3].flatMap((k) => indexItems(LOU, "S" + k + "-", 8)).slice(0, 30).map((it, i) => Object.assign(it, { mk: String(i).padStart(20, "0"), ar: [1.25, 1, 1.4, 0.9][i % 4] }));
/// A friend's page through the bridge: her lists and her pieces.
function visitPage(o, wish = false) {
  const lists = [{ id: "2B2B2B2B-0000-4000-8000-00000000000" + o.slice(4, 5), name: "Wishlist", isMain: true, isPrivate: false, memberIDs: [], creatorID: o, createdAt: NOW - 90 * D }];
  const items = PIECES.slice(0, 6).map(([id, name, brand, store, amount, cur, host], i) => ({
    id: "V" + o.slice(1, 5) + "-" + id, name, brand, store, priceAmount: amount, priceCurrency: cur,
    // The sixth is a product she wants too (the same link as hers): "Added", and Unwant.
    urlString: i === 5 ? `https://${host}/p/${id.toLowerCase()}` : `https://${host}/p/v${id.toLowerCase()}`,
    imageURLString: img("v-" + id), imageCandidateURLs: [], addedAt: NOW - (i + 2) * D, listIDs: [lists[0].id], ownerID: o, sortIndex: i,
    status: i === 1 || i === 3 ? "reserved" : "available", reservedByMe: i === 3 || undefined, reservedNote: i === 3 ? "Happy birthday!" : undefined, groupGift: i === 2 ? { targetAmount: amount, currencyCode: cur, contributions: [{ name: "Jonas", amount: 40 }] } : undefined,
  }));
  // Her wishes with no link (SED-1116): W1 free and with no price, W2 with
  // a price and reserved by Claire, W3 reserved by someone else.
  if (wish) items.push(
    { id: "V" + o.slice(1, 5) + "-W1", name: "A fine-line tattoo", urlString: "", ownPhoto: true, imageAssetURL: img("v-w1"), imageCandidateURLs: [], addedAt: NOW - 9 * D, listIDs: [lists[0].id], ownerID: o, sortIndex: 6, status: "available" },
    { id: "V" + o.slice(1, 5) + "-W2", name: "A weekend in Kyoto", urlString: "", priceAmount: 900, priceCurrency: "GBP", ownPhoto: true, imageAssetURL: img("v-w2"), imageCandidateURLs: [], addedAt: NOW - 10 * D, listIDs: [lists[0].id], ownerID: o, sortIndex: 7, status: "reserved", reservedByMe: true },
    { id: "V" + o.slice(1, 5) + "-W3", name: "A massage", urlString: "", ownPhoto: true, imageAssetURL: img("v-w3"), imageCandidateURLs: [], addedAt: NOW - 11 * D, listIDs: [lists[0].id], ownerID: o, sortIndex: 8, status: "reserved" });
  return { profile: rawProfile(o), lists, items };
}

/// The answer to one call of the page, or null for "not known here".
export function answer(method, url, { chat = "conversation", pledge = true, shared = false, newcomer = false, santa = false, kept = false, note = false, start = false, freeWish = false } = {}, body = null) {
  const u = new URL(url);
  const p = u.pathname, q = u.searchParams;
  // ---- The worker (/__api).
  if (p.startsWith("/__api/")) {
    const r = p.slice(6);
    if (r === "/feed/first" || r === "/feed/v2") return feed();
    if (r === "/feed/for" || r === "/feed/side" || r === "/more" || r === "/search" || r === "/store" || r === "/feed/like") {
      const f = feed();
      if (r === "/more" || r === "/feed/for") return { items: [] };
      if (r === "/feed/side") return { items: f.items.slice(0, 24), next: null };
      return { items: f.items.slice(0, 24), profiles: f.profiles, next: null };
    }
    // Tap what you love (start.js): the photos, her lane, her answer.
    if (r === "/feed/start") return { items: startWall(), profiles: {} };
    if (r === "/feed/start/lane") return { items: indexItems(INES, "LANE-", 8), profiles: { [INES]: { h: PEOPLE[INES].h, n: PEOPLE[INES].n } } };
    if (r === "/feed/start/picks") return body && body.picks ? { ok: true } : start ? { done: false, picks: [] } : { done: true, picks: [] };
    // The Secret Santa (wishes.js santaPost): who she spoils, the guests' links.
    if (r === "/santa-mine") return { target: MILA, round: 1, name: "Christmas 2026", budget: 30, currency: "GBP", eventDate: NOW + 8 * D, drawnBy: santa === "invited" ? JONAS : ME, count: 5 };
    if (r === "/santa-links") return { links: [{ name: "Marie", url: "https://wantd.sedonatech.uk/?santa=1a&t=2b" }] };
    if (r === "/santa-draw") return { target: MILA, round: 1, count: 3, unsent: [] };
    if (r === "/santa-leave" || r === "/santa-delete") return { ok: true };
    if (r === "/member") {
      const o = q.get("owner");
      if (o === ME && newcomer) return { profile: null, items: [] };
      if (o === ME) return { profile: { h: PEOPLE[ME].h, n: PEOPLE[ME].n, fr: 12, fg: 9 }, items: myItems().map((it) => ({ id: it.id, u: it.urlString, wn: 3 })) };
      if (PEOPLE[o]) return { profile: person(o), items: indexItems(o, "M-", 6) };
      return { profile: null, items: [] };
    }
    if (r === "/people") {
      const owners = q.get("owners");
      const all = Object.keys(PEOPLE).filter((o) => o !== ME);
      if (owners) return { people: owners.split(",").filter((o) => PEOPLE[o]).map(person) };
      const term = (q.get("q") || "").toLowerCase();
      return { people: all.filter((o) => PEOPLE[o].h.includes(term) || PEOPLE[o].n.toLowerCase().includes(term) || term.length < 3).map(person).slice(0, Number(q.get("limit")) || 8) };
    }
    if (r === "/circle") return { circle: (q.get("owners") || "").split(",").filter((o) => PEOPLE[o]).map((o) => ({ o, profile: person(o), count: 8, latest: indexItems(o, "C-", 6) })) };
    return { ok: true };
  }
  // ---- The bridge (/__bridge): what account.js asks for a member signed in by email.
  if (p.startsWith("/__bridge/")) {
    const r = p.slice(9);
    if (method !== "GET") {
      if (r.endsWith("/received")) return { status: "purchased", unwrappingNote: note ? "Happy birthday Claire. I hope it is the camel one!" : null, unwrappingFrom: note ? "Mila" : null };
      if (r === "/v1/records") return { saved: ((body && body.saves) || []).map((x) => ({ name: x.name })), deleted: ((body && body.deletes) || []).map((x) => ({ name: x.name })) };
      if (r === "/v1/me") return { deleted: true };
      if (r.startsWith("/v1/items/") && method === "PUT") { const id = decodeURIComponent(r.slice(10)); return { item: Object.assign({}, myItems().find((it) => it.id === id) || myItems()[0], body, { id, ownerID: ME }) }; }
      if (r.startsWith("/v1/lists/") && method === "PUT") return { list: Object.assign(myLists()[1], body, { id: r.split("/")[3] }) };
      return { ok: true };
    }
    if (r === "/v1/me") return { profile: newcomer ? null : rawProfile(ME) };
    if (r === "/v1/me/items") return { items: newcomer ? [] : myItems(freeWish) };
    if (r === "/v1/me/santa") return { draws: santa ? [{ group: "4D4D4D4D-0000-4000-8000-000000000001", name: "Christmas 2026", round: 1, budget: 30, currency: "GBP", eventDate: NOW + 8 * D, drawnBy: santa === "invited" ? JONAS : ME, count: 5 }] : [] };
    if (r.endsWith("/memberships") && r.startsWith("/v1/lists/")) return { memberships: q.get("state") === "accepted" ? [{ memberID: MILA, at: NOW }] : [] };
    if (r === "/v1/me/lists" && kept) return { lists: myLists().map((l) => l.name === "Home" ? Object.assign(l, { memberIDs: [MILA, JONAS], memberSince: { [MILA]: NOW - 3 * D, [JONAS]: NOW - D }, occasion: "wedding", eventDate: NOW + 200 * D }) : l),
      sharedWithMe: [{ id: "3C3C3C3C-0000-4000-8000-000000000001", name: "Ski trip", isMain: false, isPrivate: false, memberIDs: [ME, LOU], memberSince: {}, creatorID: MILA, createdAt: NOW - 2 * D }] };
    if (r === "/v1/me/lists") return { lists: myLists(), sharedWithMe: shared ? [{ id: "3C3C3C3C-0000-4000-8000-000000000001", name: "Ski trip", isMain: false, isPrivate: false, memberIDs: [ME], memberSince: { [ME]: NOW - 2 * D }, creatorID: MILA, createdAt: NOW - 2 * D }] : [] };
    if (r === "/v1/me/memberships") return { memberships: [] };
    if (r === "/v1/me/pledges") return { pledges: pledge ? [{ recordName: "pledge-1", token: "fixture-pledge", fromName: "Mila", amount: 150, currencyCode: "GBP", status: "offered" }] : [] };
    if (r === "/v1/me/friends") return { friends: [MILA, JONAS, INES].map((o) => ({ profile: rawProfile(o) })), pending: [{ ownerID: LOU }] };
    if (r === "/v1/me/activity") {
      if (q.get("peek")) return { newest: NOW - 20 * 60000 };
      return {
        follows: [{ who: SAM, at: NOW - 15 * 60000 }, { who: NOOR, at: NOW - 3 * H }, { who: LOU, at: NOW - 3 * D }],
        rewants: [{ id: "r1", who: MILA, key: "https://arket.com/p/a1", name: PIECES[0][1], at: NOW - 40 * 60000 }, { id: "r2", who: JONAS, key: "https://polene-paris.com/p/a2", name: PIECES[1][1], at: NOW - 2 * D }],
        people: [SAM, NOOR, LOU, MILA, JONAS].map(rawProfile), nextFollows: null, nextRewants: null, iFollow: [LOU, MILA, JONAS],
      };
    }
    if (r === "/v1/me/follow-lists") return { followers: [MILA, JONAS, SAM, NOOR].map(rawProfile), following: [MILA, JONAS, INES, LOU].map(rawProfile), followBack: [MILA, JONAS], next: null };
    if (r === "/v1/profiles") return { profiles: (q.get("ownerIDs") || "").split(",").filter((o) => PEOPLE[o]).map(rawProfile) };
    if (r.startsWith("/v1/profiles/")) {
      const h = decodeURIComponent(r.slice(13)), o = Object.keys(PEOPLE).find((k) => PEOPLE[k].h === h);
      return o ? visitPage(o, freeWish) : { profile: null, lists: [], items: [] };
    }
    if (r.startsWith("/v1/follows/")) return { following: true };
    if (r.startsWith("/v1/handles/")) return { available: true };
    if (r.startsWith("/v1/lists/") && r.endsWith("/items")) return { items: [] };
    if (r.startsWith("/v1/items/")) {
      const id = decodeURIComponent(r.slice(10)).split("/")[0];
      const all = myItems(freeWish).concat(...Object.keys(PEOPLE).filter((o) => o !== ME).map((o) => visitPage(o, freeWish).items));
      return { item: all.find((it) => it.id === id) || myItems()[0] };
    }
    if (r === "/v1/chat") return chat === "conversation" ? { hasConversation: true, unread: 1 } : { hasConversation: false, unread: 0 };
    if (r === "/v1/chat/thread") return { lines: [
      { id: "c1", from: "founder", text: "Hello Claire, I'm Agathe. I make Wantd on my own. Tell me anything that would make it better for you.", at: NOW - 3 * D },
      { id: "c2", from: "member", text: "I'd love a way to sort by shop.", at: NOW - 2 * D },
      { id: "c3", from: "founder", text: "Noted, thank you. It's on the list for January.", at: NOW - D },
    ] };
    return {};
  }
  // ---- The worker's stars (wishes.js RATINGS_URL), read only.
  if (u.host === "wantd-reserve.wantd-reserve.workers.dev" && p === "/ratings" && method === "GET") return { avg: 4.4, n: 12 };
  return null;
}
