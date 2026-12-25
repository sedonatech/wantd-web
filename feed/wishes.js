// The Wishlist tab of Wantd on the web (SED-942): her own lists and pieces,
// read and written in CloudKit as the member herself (CloudKit JS, the same
// identity as the iPhone's), screen for screen as the Mac's HomeView.
// Loaded after the feed page's own script and built on its words and walls.
(function () {
"use strict";

// The words, as the app says them (Localizable.xcstrings).
const W = words("W", {
  founder: "Founder",
  share: "Share", shareLink: "Share link", shareCarousel: "Share as carousel", copied: "Link copied", shareText: "Here is my WANTD wishlist", shareTitle: (n) => `${n}'s WANTD`,
  friendsLink: (n) => `Only your friends see ${n} from this link.`,
  wantsN: (n) => `${n.toLocaleString(LOCALE)} ${n === 1 ? "want" : "wants"}`, followersN: (n) => `${n.toLocaleString(LOCALE)} ${n === 1 ? "follower" : "followers"}`,
  moveToTop: "Move to top", moveToFront: "Move to front",
  all: "All", edit: "Edit", granted: "Granted", sort: "Sort", filter: "Filter", view: "View", on: "On",
  sortDefault: "Default", sortNewest: "Newest first", sortOldest: "Oldest first", sortPriceUp: "Ascending price", sortPriceDown: "Descending price",
  grid2: "Grid (2 per row)", grid4: "Grid (4 per row)", grid5: "Grid (5 per row)", gridView: "Grid view",
  priceToCheck: "Price to check", onTheirWay: "Your wants are on their way from iCloud.", nothingHere: "Nothing on this list yet.", firstWant: "Add your first want with this plus.",
  addTitle: "Add a want", addSubtitle: "Paste any product link", shopPrompt: "Or type a shop, like sephora.fr", paste: "Paste",
  // A wish written by hand, with no shop link: a trip, a tattoo (SED-1116).
  writeSubtitle: "Write it yourself", writeWish: "Or write a wish, like a trip", addPhoto: "Add a photo", writeYourWish: "Write your wish.",
  yourWish: "Your wish", wishPrompt: "e.g. A weekend in Kyoto", priceIfYouLike: "Price, if you like", details: "Details", detailsPrompt: "Where, when, which one…",
  reading: "Reading the page…", cantRead: "Couldn't read this link", badLink: "Please paste a valid product link.",
  productName: "Product name", namePrompt: "e.g. Wide-leg trousers", storeOrBrand: "Store or brand", storePrompt: "ASOS, Sephora…", amount: "Amount", currency: "Currency", select: "Select",
  note: "Personal note", notePrompt: "Size, color, comment…", addToLists: "Add to lists", newList: "New list",
  addToWishlist: "Add to wishlist", addAnyway: "Add anyway", already: "Already Wantd.",
  storefront: "This link is the whole shop. Share the product's own page.", instagram: "Instagram links can't be added. Add the shop's own page.", wrongPrice: "This price looks wrong.", noPhoto: "Every want needs its photo.", noPrice: "Every want needs its price.", forTotal: (t) => ` for ${t}`, visEveryone: "Everyone", visFriends: "Friends", visOnlyMe: "Only me",
  newListTitle: "A new list.", nameIt: "Name it", visible: "Visible to your circle.", privateOnlyYou: "Private. Only you can see it.", create: "Create",
  editWant: "Edit want", save: "Save", cancel: "Cancel", delete: "Delete", unwant: "Unwant",
  deleteAsk: "Delete this want?", deleteBody: "It will leave your wishlist for good.", unwantAsk: "Unwant this?", unwantBody: "It leaves your wishlist, and your want mark comes off everywhere.",
  inWhichLists: "In which lists?", tapToAddRemove: "Tap to add or remove", wishGranted: "Wish granted", grantedUndo: "Wish granted. Tap to undo", wasGift: "Was it a gift?", yesGift: "Yes, a gift", noTreat: "No, I couldn't resist",
  leaveList: "Leave this list", deleteWithWants: "Delete with its wants", deleteListAsk: (n) => `Delete ${n}?`, deleteListBody: "A want that also lives on another list stays there either way.",
  choosePhoto: "Choose photo",
  offersYou: (from, amount) => `${from} offers you ${amount}.`, choosePiece: " Choose a piece.", chooseLine: "Choose the piece it becomes. They will see your choice and shop it themselves.",
  promiseCovers: (a, b) => `Their promise covers ${a} of ${b}.`, chooseThisOne: "Choose this one?", chooseIt: "Choose it", willSee: (from) => `${from} will see the piece you chose and give it to you.`,
  declinePromise: "Decline this promise", declinePromiseAsk: "Decline this promise?", decline: "Decline", leavesUntold: (from) => `It leaves your wishlist. ${from} will not be told.`,
  didNotGo: "That did not go through", checkConn: "Check your connection and try again.", ok: "OK",
  yourBudget: "Your budget", reset: "Reset", done: "Done", from: "From", to: "To", apply: "Apply", shop: "Shop", lists: "Lists", privateList: "Private list", deleteList: "Delete this list",
  deleteListKeep: "Delete, keep its wants",
  editProfile: "Edit profile", useInitial: "Use initial", nameLabel: "Name", username: "Username", usernamePrompt: "yourname",
  handleHint: "Your public handle. Friends use it to find you.", handleInvalid: "2 to 15 letters or numbers.", handleChecking: "Checking availability…",
  handleAvailable: (h) => `@wtd-${h} is available.`, handleTaken: "Already taken. Try another.", handleOffline: "Can't check right now. Check your connection.",
  pricesIn: "Prices in", legal: "Legal", saving: "Saving…",
  signOut: "Sign out", privacy: "Privacy Policy", terms: "Terms of Service", commission: "Shop links may earn Wantd a commission, at no cost to you.",
  shareAsk: (who, list) => `${who} wants to share the ${list} list with you.`, aMember: "A member", yes: "Yes", no: "No",
  callYou: "What should we call you?", nameLine: "The name your circle will read on your list.", yourName: "Your name", thatsMe: "That's me",
  spoilTitle: "The day to spoil you.", spoilLine: "Add your birthday, so your circle never has to ask.", addBirthday: "Add my birthday", notNow: "Not now",
  // Stars under a piece (SED-864).
  rateAsk: "You have it. Would you recommend it?", rateOnly: "Only members who have a piece can rate it.", rateLow: "Not at all", rateHigh: "Absolutely", rateYes: "Yes, I have it", rateFailed: "That did not go through",
  rateWho: (n) => `${n.toLocaleString(LOCALE)} ${n === 1 ? "who has it" : "who have it"}`, rateStar: (i) => `${i} out of 5`,
  heardTitle: "How did you hear about us?", heardLine: "I make Wantd on my own. Knowing where you came from helps.",
  heardFamily: "Family and friends", heardStore: "App Store", heardElse: "Somewhere else", where: "Where?", cont: "Continue",
  madeForLine: "Your feed starts there. You can change it any time.",
  welcomeTo: "Welcome to", openMyList: "Open my list", connIssue: "Connection issue. Try again in a moment.", oneMoment: "One moment...",
  everyDevice: "Your wishlist, on every device.", withApple: "Continue with Apple", withGoogle: "Continue with Google", withEmail: "Continue with email",
  yourEmail: "Your email.", emailLine: "We'll send you a six-digit code. No password, ever.", emailPrompt: "you@example.com", sendCode: "Send me the code",
  inbox: "Check your inbox.", codeLine: (e) => `The code we sent to ${e}. It works for 10 minutes.`, codePrompt: "6 digits", codeAgain: "Send another code", otherEmail: "Another email", back: "Back",
  codeWrong: "That's not the code. Try again.", codeExpired: "This code has expired. Send another one.", emailBad: "That doesn't look like an email address.", tooMany: "Too many codes asked. Wait a quarter of an hour.",
  unreachable: "Couldn't reach Wantd. Check your connection and try again.", googleFailed: "Google didn't let you in this time. Try again.",
  writeToUs: "Write to us", founderOf: "Founder of Wantd", writeToAgathe: "Write to Agathe", tellMore: "Tell me more", send: "Send",
  chatFailed: "Your conversation did not open. Check your connection.", tryAgain: "Try again", notSent: "Not sent. Try again", answersAgathe: "Answers Agathe",
  unreadN: (n) => `${n.toLocaleString(LOCALE)} ${n === 1 ? "new message" : "new messages"}`,
  betterTitle: "Make Wantd\nbetter.", betterLine: "What is missing, what annoyed you, what you wish it did. We read everything.", writeItHere: "Write it here",
  notThrough: "That did not go through. Check your connection and try again.", sendingDots: "Sending...",
  // An empty tab (HomeView.emptyShelfLine).
  noneInRange: "Nothing in this price range.", widen: "Widen the range, or clear the filter.", shelfEmpty: "Nothing here yet.", shelfHint: "Pieces you mark as yours land here.",
  nothingIn: (n) => `Nothing in ${n} yet.`, fileHere: "Add a want, or open one you already saved and file it here.",
  single1: "Single (1 per row)", moodboard: "Moodboard",
  // The note that was waiting with a gift (UnwrapNoteView).
  noteWaiting: "A note was waiting\nwith this gift.", keepIt: "Keep it", giftFrom: (n) => `From ${n}.`,
  // A list, whole: who sees it, who keeps it, its occasion (ListManageSheet, NewListSheet).
  forOccasion: "For an occasion", ocBaby: "A baby", ocWedding: "A wedding", ocHome: "A new home", ocElse: "Something else", addDate: "Add the date",
  babyDue: (d) => `A baby, due ${d}.`, babyOn: "A baby is on the way.", weddingDay: (d) => `A wedding, ${d}.`, weddingOn: "A wedding is on the way.", homeDay: (d) => `A new home, ${d}.`, homeOn: "A new home is on the way.",
  whoSees: "Who sees it", seesPublic: "Public, on your profile.", seesFriends: "Friends only: those you follow who follow you back.", seesYou: "Private, only you.", seesMembers: "Private, members only.", privateMembers: "Private. Only its members can see it.",
  whoKeeps: "Who keeps it", yoursAlone: "Yours alone.", collaborative: "Make it collaborative", keptWith: "Kept with:", noReservations: "No member sees its reservations.", sharedBy: (n) => `Shared by ${n}.`, someMember: "a member",
  you: "you", invited: "invited", remove: "Remove", pickPrompt: "Name or @handle", add: "Add", noMember: "No member by that name yet.",
  leaveAsk: (n) => `Leave ${n}?`, leave: "Leave", leaveBody: "Nothing is deleted for the others. The list simply stops appearing here.",
  // Her menu, her account (ProfileMenuSheet, ProfileEditSheet).
  inviteFriend: "Invite a friend", inviteText: "Join Wantd, cool people's wishlist app", leaveReview: "Leave a review", secretSanta: "Secret Santa", wishlistWord: "Wishlist",
  cleanUp: "Clean up duplicates", noDuplicates: "No duplicates found.", oneDuplicate: "One duplicate removed.", duplicatesN: (n) => `${n.toLocaleString(LOCALE)} duplicates removed.`,
  deleteAccount: "Delete my account", deletingAccount: "Deleting...", cloudUnreached: "Could not reach iCloud. Nothing was deleted, try again in a moment.",
  helpMe: "Help me understand.", whyLeave: "I make Wantd on my own, and I read every message. What made you leave? It helps me do better.", ratherNot: "I'd rather not say",
  deleteAccountAsk: "Delete your account?", deleteEverything: "Delete everything", deleteAccountBody: "Your wishlist, your lists, your profile and everything your circle sees of you are removed for good. This cannot be undone.",
  // A piece: its fields, its photo, where she saw it (EditItemSheet, ImageCropSheet, ProductDetailView).
  brand: "Brand", optional: "Optional", store: "Store", originalLink: "Original link",
  crop: "Crop", cropHint: "Drag the corners. Move the frame from its middle.", useCrop: "Use this crop",
  rewantedFrom: (n) => `Rewanted from ${n}`, noLongerOn: (n) => `No longer on ${n}'s list`,
  // What the link opens, said before it leaves (SharePreviewSheet).
  shareStory: "Share as story", onlyListVisible: (n) => `Only ${n} is visible from this link.`, listStaysPrivate: "This list is private: the link shares your profile, without it.",
  profileFromLink: "This link shares your profile and its public lists.", wholeProfile: "Share my whole profile instead", onlyListInstead: (n) => `Share only ${n} instead`,
  // Secret Santa (SantaHubView, SantaSetupSheet, SantaRevealView).
  santaTitle: "Secret Santa.", santaWaiting: "Your Secret Santa name is waiting.", santaSee: " See who you spoil.",
  santaRule: "One name each, drawn in private. Nobody learns who has whom, the organizer included.", santaNone: "No draw yet. Gather your circle and let the names fall.", santaStart: "Start a Secret Santa",
  santaCircle: "Your circle", santaWho: "See who you spoil", santaOfYou: (n) => `${n.toLocaleString(LOCALE)} of you`, santaAround: (a) => `around ${a} each`, santaFor: (d) => `for ${d}`,
  santaLinks: "One personal link per guest. Send each their own; opening it shows their name.", santaAgain: "Draw again", santaDrawing: "Drawing…",
  santaAgainAsk: "Draw the names again?", santaAgainBody: "Everyone gets a new name. The old ones stop counting.", santaDeleteAsk: "Delete this circle?", santaDeleteBody: "The draw is forgotten for everyone. Nobody is told.",
  santaUnsent: (n) => `Wantd could not write to ${n}.`, santaUnsentBody: "Check the address. Everyone else has their name.",
  santaSetupRule: "Everyone draws one name, in private. Nobody learns who has whom, you included.", santaNamePrompt: "Christmas 2026", santaTheCircle: "The circle", santaYou: "You",
  santaMemberOrEmail: "A member or an email", santaByEmail: "by email", santaFirstName: "First name", santaAddEmail: (e) => `Add ${e} by email`, santaNoMember: "No member by that name. Anyone else joins by email.", santaAlready: (e) => `${e} is already in.`,
  santaJoin: "A member joins by their handle and finds their name in Wantd. Anyone else, by email: Wantd writes them their name.",
  santaBudget: "Budget", santaBudgetHint: "A budget everyone keeps to, if you want one.", santaSetDay: "Set the day you exchange", santaNoDay: "No day after all", santaDraw: "Draw the names",
  santaThisYear: "This year, you spoil", santaAroundLine: (a) => `Keep it around ${a}.`, santaForLine: (d) => `For ${d}.`, santaHush: "Not a word to anyone.", santaOpenList: "Open their list", santaLater: "Later", santaKeep: "Keep it to yourself",
  santaStarted: (n) => `${n} started this Secret Santa. Not part of it?`, santaLeaveIt: "Leave it.", santaLeaveAsk: "Leave this Secret Santa?", santaLeaveBody: "Whoever drew your name gets another one. Nobody else is told.", santaOrganizer: "the organizer",
});

const FOUNDER = "_e4a756c55355bc6245fe776aede18bbb";
const CURRENCIES = ["EUR", "GBP", "USD", "CHF", "CAD", "AUD", "SEK", "NOK", "DKK", "PLN", "JPY", "AED", "SGD", "HKD", "NZD", "CZK", "HUF", "RON", "MXN", "BRL", "TRY", "INR", "KRW", "ZAR"];

// ---------------------------------------------------------------------------
// State.
// ---------------------------------------------------------------------------
const me = {
  id: null,            // her ownerID, CKContainer.userRecordID().recordName
  via: null,           // "ck": Apple, the page reads iCloud as herself; "bridge": Google or email, through the server
  listOrder: [],       // her lists in the order she gave them (SED-1117), by id
  profile: null,       // { h, n, fr, fg, avatarURL, emoji }
  lists: [],           // { id, name, isMain, isPrivate, memberIDs, creatorID, createdAt, recordName, _tag }
  pending: [],         // lists someone shared with her, still waiting for her yes
  pendingNames: {},    // their creators' first names, for the question
  words: new Map(),    // her word on each shared list: LISTUUID -> { state, at, tag }
  asking: false,
  items: [],           // index-shaped pieces, with si (sortIndex), st (status), rb (reservedBy), note, _tag
  extras: {},          // listID -> the co-members' pieces of a list kept with others (WishlistStore.sharedListExtras)
  santa: [],           // the Secret Santas she is in: { group, name, round, budget, currency, eventDate, drawnBy, count }
  pledges: [],         // promises made on her list (SED-611): { recordName, token, fromName, amount, currencyCode, status }
  loaded: false, loading: false, error: null,
  fromSnapshot: false, // what shows is her last Wishlist kept here, the fresh one is on its way
  newcomer: false,     // her profile was read and she has none: the entrance is hers
  listID: null,        // null = All
  shelf: false,        // the Granted shelf
  sort: "manual",
  view: "grid",        // grid, single or moodboard (WishView)
  budget: null,        // [low, high] in the viewer's money
};
let wall = null;
const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

const container = () => (window.CloudKit ? CloudKit.getDefaultContainer() : null);
const db = () => container().publicCloudDatabase;
// On a local try the page shows the founder's public pieces, read only; with
// ?bridge, or once a bridge session is open, it behaves as the real site
// does (the doors, then a local bridge on CloudKit Development).
const DEMO = LOCAL && !new URLSearchParams(location.search).has("bridge") && !(window.Account && window.Account.identity());
const viaBridge = () => me.via === "bridge";
const Bridge = () => window.Account.bridge;

// ---------------------------------------------------------------------------
// Records <-> the index's shape the feed page already draws.
// ---------------------------------------------------------------------------
const v = (r, k) => (r.fields && r.fields[k] ? r.fields[k].value : undefined);
function itemFromRecord(r) {
  const asset = v(r, "imageAsset");
  const it = {
    id: r.recordName, n: v(r, "name") || "", b: v(r, "brand"), s: v(r, "store"),
    pt: v(r, "priceText"), pa: typeof v(r, "priceAmount") === "number" ? v(r, "priceAmount") : undefined, pc: v(r, "priceCurrency"),
    pw: typeof v(r, "priceWas") === "number" ? v(r, "priceWas") : undefined,
    u: v(r, "urlString") || "", i: v(r, "imageURLString") || undefined, ic: v(r, "imageCandidateURLs") || [],
    at: v(r, "addedAt") || Date.now(), l: v(r, "listIDs") || [], o: v(r, "ownerID"),
    si: typeof v(r, "sortIndex") === "number" ? v(r, "sortIndex") : 0, st: v(r, "status") || "available", rb: v(r, "reservedBy"),
    note: v(r, "personalNote"), aw: v(r, "alsoWantedBy") || [], rf: v(r, "rewantedFrom"), _tag: r.recordChangeTag,
    nc: v(r, "netContent") || undefined, ncf: v(r, "netContentFor") || undefined,
    mw: v(r, "mostWanted") === 1 ? 1 : undefined,
  };
  if (v(r, "ownPhoto") === 1 && asset && asset.downloadURL) { it.op = 1; it.ia = String(asset.downloadURL).replace("${f}", "photo.jpg"); }
  return it;
}
function listFromRecord(r) {
  return {
    id: v(r, "listUUID"), name: v(r, "name") || "", isMain: v(r, "isMain") === 1, isPrivate: v(r, "isPrivate") === 1,
    // Friends only (SED-985): a private list her friends (mutual follows) see.
    friendsOnly: v(r, "isPrivate") === 1 && v(r, "friendsOnly") === 1,
    memberIDs: v(r, "memberIDs") || [], memberSince: v(r, "memberSince") || [], occasion: v(r, "occasion") || null, eventDate: v(r, "eventDate") || null, creatorID: v(r, "ownerID"), createdAt: v(r, "createdAt") || 0, recordName: r.recordName, _tag: r.recordChangeTag,
  };
}

// ---------------------------------------------------------------------------
// The door of a shared list, as the app keeps it (WishlistStore, SED-695): a
// list someone shared with her waits for her yes, and one she refused or
// left stays out, whatever the creator's record still says. Her word is her
// own record, `membership-<list>-<her>`: "accepted" or "left", and when.
// ---------------------------------------------------------------------------
const ACCEPTANCE_BIRTH = Date.UTC(2026, 8, 17, 12);   // WishlistStore.acceptanceBirth
/// When she was invited into this list ("<member>|<seconds>"), in ms.
function invitedAt(l) {
  for (const e of l.memberSince || []) {
    const i = String(e).indexOf("|");
    if (i > 0 && String(e).slice(0, i) === me.id) { const s = Number(String(e).slice(i + 1)); return Number.isFinite(s) ? s * 1000 : null; }
  }
  return null;
}
/// "in", "asked" or "out" for a list someone else created.
function doorOf(l, word) {
  const since = invitedAt(l);
  // A leave older than a fresh invitation is over (reconcileLeaves).
  if (word && word.state === "left" && !(since != null && since > word.at)) return "out";
  // Only an invitation from after the door was born is asked (needsAcceptance).
  if (since != null && since >= ACCEPTANCE_BIRTH && !(word && word.state === "accepted" && word.at >= since)) return "asked";
  return "in";
}
const membershipName = (l) => `membership-${l.id}-${me.id}`;
async function sayToList(l, state) {
  const at = Date.now();
  if (viaBridge()) { await Bridge().sayToList(l.id, state, at); me.words.set(String(l.id).toUpperCase(), { state, at, tag: null }); return; }
  const word = me.words.get(String(l.id).toUpperCase());
  const rec = { recordType: "ListMembership", recordName: membershipName(l),
    fields: { listUUID: f(l.id, "STRING"), memberID: f(me.id, "STRING"), state: f(state, "STRING"), at: f(at, "TIMESTAMP") } };
  if (word && word.tag) rec.recordChangeTag = word.tag;
  const res = await db().saveRecords([rec]);
  if (res.hasErrors) throw new Error(res.errors.map((e) => e.ckErrorCode + " " + (e.reason || "")).join(", "));
  me.words.set(String(l.id).toUpperCase(), { state, at, tag: res.records[0] && res.records[0].recordChangeTag });
}
/// The app's question, one list at a time: "Mila wants to share the
/// Christmas list with you." No, Yes.
function askNextShare() {
  const l = me.pending[0];
  if (!l || me.asking) return;
  me.asking = true;
  const next = () => { me.asking = false; me.pending = me.pending.filter((x) => x.id !== l.id); paint(); askNextShare(); };
  alertBox(W.shareAsk(me.pendingNames[l.creatorID] || W.aMember, l.name), "", W.yes, async () => {
    await sayToList(l, "accepted");
    me.lists = inOrder(me.lists.concat([l]));
    next();
  }, { cancelLabel: W.no, onCancel: async () => { await sayToList(l, "left"); next(); } });
}
const f = (value, type) => ({ value, type });

/// The piece as the bridge wants it whole: its PUT writes the price and
/// the picture every time (an absent one clears them) and asks the name, so
/// an edit sends the piece as it stands with the change on top.
function bridgeBody(it, changes) {
  const body = { name: it.n || "", urlString: it.u || "", addedAt: it.at || Date.now(), sortIndex: typeof it.si === "number" ? it.si : 0,
    imageURLString: it.op ? null : (it.i || null), priceText: it.pt || null };
  if (it.s) body.store = it.s;
  if (it.b) body.brand = it.b;
  if (typeof it.pa === "number") { body.priceAmount = it.pa; body.priceCurrency = it.pc || null; }
  if ((it.l || []).length) body.listIDs = it.l;
  if (it.note) body.personalNote = it.note;
  if ((it.ic || []).length) body.imageCandidateURLs = it.ic.slice(0, 20);
  if (it.rf) body.rewantedFrom = it.rf;
  return Object.assign(body, changes || {});
}
const ITEM_FIELDS = ["name", "brand", "store", "priceText", "priceAmount", "priceCurrency", "priceWas", "urlString", "status", "addedAt", "sortIndex", "reservedBy", "listIDs", "personalNote", "alsoWantedBy", "imageCandidateURLs", "imageURLString", "ownerID", "rewantedFrom", "ownPhoto", "imageAsset", "netContent", "netContentFor", "mostWanted"];
/// Her own pieces, read now (fetchItems(ownerID:)).
const herItems = async () => (await queryAll({ recordType: "Item", filterBy: [{ fieldName: "ownerID", comparator: "EQUALS", fieldValue: { value: me.id } }] }, { resultsLimit: 200, desiredKeys: ITEM_FIELDS })).map(itemFromRecord);
/// Every piece filed on a list, whoever wrote it (fetchItems(inList:)).
async function itemsInList(listID) {
  const rows = await queryAll({ recordType: "Item", filterBy: [{ fieldName: "listIDs", comparator: "LIST_CONTAINS", fieldValue: { value: listID } }] },
    { resultsLimit: 200, desiredKeys: ITEM_FIELDS });
  return rows.map(itemFromRecord);
}
async function queryAll(query, options) {
  const out = [];
  let res = await db().performQuery(query, options);
  for (;;) {
    if (res.hasErrors) throw new Error(res.errors.map((e) => e.ckErrorCode + " " + (e.reason || "")).join(", "));
    out.push(...res.records);
    if (!res.moreComing) break;
    res = await db().performQuery(res);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Loading her things.
// ---------------------------------------------------------------------------
async function load() {
  if (me.loading) return;
  me.loading = true; me.error = null;
  paint();
  try {
    if (DEMO) {
      const page = await getJSON("/member?owner=" + encodeURIComponent(me.id));
      me.profile = page.profile ? { h: page.profile.h, n: page.profile.n, fr: page.profile.fr || 0, fg: page.profile.fg || 0 } : null;
      me.items = (page.items || []).map((it, i) => Object.assign({ si: i, st: "available", l: it.l || [] }, it));
      me.lists = [];
    } else {
      // Her things, read as herself in iCloud (Apple) or through the bridge
      // (Google, email): the same pieces, lists, words and profile either way.
      let items, lists, sharedLists, words, profilesRead, member;
      if (viaBridge()) {
        const [mine, w, m, pl] = await Promise.all([Bridge().mine(), Bridge().words().catch(() => null), getJSON("/member?owner=" + encodeURIComponent(me.id)).catch(() => null), Bridge().pledges().catch(() => [])]);
        items = mine.items; lists = mine.lists; sharedLists = mine.shared; words = w; member = m;
        profilesRead = mine.profile ? [Object.assign(mine.profile, { lo: mine.listOrder })] : [];
        me.pledges = pl;
      } else {
        const [itemsR, mineR, sharedR, profR, m, wordsR] = await Promise.all([
          herItems(),
          queryAll({ recordType: "List", filterBy: [{ fieldName: "ownerID", comparator: "EQUALS", fieldValue: { value: me.id } }] }, { resultsLimit: 200 }),
          queryAll({ recordType: "List", filterBy: [{ fieldName: "memberIDs", comparator: "LIST_CONTAINS", fieldValue: { value: me.id } }] }, { resultsLimit: 200 }).catch(() => []),
          // null when the read failed: a profile that could not be read is not
          // "she has none" (ensureProfileOnce), and nobody is walked in on it.
          queryAll({ recordType: "Profile", filterBy: [{ fieldName: "ownerID", comparator: "EQUALS", fieldValue: { value: me.id } }] }, { resultsLimit: 5 }).catch(() => null),
          getJSON("/member?owner=" + encodeURIComponent(me.id)).catch(() => null),
          queryAll({ recordType: "ListMembership", filterBy: [{ fieldName: "memberID", comparator: "EQUALS", fieldValue: { value: me.id } }] }, { resultsLimit: 200 }).catch(() => null),
        ]);
        items = itemsR; lists = mineR.map(listFromRecord); sharedLists = sharedR.map(listFromRecord); member = m;
        // The promises made on her list (fetchMyPledges): a giver named an
        // amount, she picks the piece it becomes.
        me.pledges = (await queryAll({ recordType: "GiftPledge", filterBy: [{ fieldName: "ownerID", comparator: "EQUALS", fieldValue: { value: me.id } }] },
          { resultsLimit: 50, desiredKeys: ["token", "fromName", "amount", "currencyCode", "status"] }).catch(() => []))
          .map((r) => ({ recordName: r.recordName, token: v(r, "token"), fromName: v(r, "fromName"), amount: v(r, "amount"), currencyCode: v(r, "currencyCode") || "EUR", status: v(r, "status") || "offered" }))
          .filter((p) => p.token && p.fromName && typeof p.amount === "number");
        // Her own word on the lists shared with her: her record only, never the
        // creator's note of the invitation ("listinvite-…", same type).
        words = wordsR ? new Map() : null;
        for (const r of wordsR || []) {
          if (!String(r.recordName || "").startsWith("membership-")) continue;
          const id = String(v(r, "listUUID") || "").toUpperCase(), state = v(r, "state");
          if (id && (state === "left" || state === "accepted")) words.set(id, { state, at: v(r, "at") || 0, tag: r.recordChangeTag });
        }
        profilesRead = profR && profR.map((r) => {
          const x = r.fields || {}; const asset = x.avatarAsset && x.avatarAsset.value && x.avatarAsset.value.downloadURL;
          return { b: (x.birthday && x.birthday.value) || null, h: (x.handle && x.handle.value) || "", n: (x.displayName && x.displayName.value) || "", avatarURL: asset ? String(asset).replace("${f}", "avatar.jpg") : null, emoji: (x.avatarEmoji && x.avatarEmoji.value) || null, cu: (x.currency && x.currency.value) || null, mf: (x.madeFor && x.madeFor.value) || null, lo: (x.listOrder && x.listOrder.value) || [] };
        });
      }
      me.items = items.filter((it) => it.n);
      lists = lists.filter((l) => l.id);
      const known = new Set(lists.map((l) => l.id));
      me.words = words || new Map();
      // A list someone shared with her passes the door first. When her word
      // could not be read, none of them shows: a failed read is not a yes.
      const pending = [];
      for (const l of words ? sharedLists : []) {
        if (!l.id || l.creatorID === me.id || known.has(l.id)) continue;
        known.add(l.id);
        const door = doorOf(l, me.words.get(String(l.id).toUpperCase()));
        if (door === "in") lists.push(l); else if (door === "asked") pending.push(l);
      }
      if (profilesRead && profilesRead[0] && Array.isArray(profilesRead[0].lo)) me.listOrder = profilesRead[0].lo;
      me.lists = inOrder(lists);
      me.pending = pending;
      // A co-owned tab shows the WHOLE list (HomeView): the co-members' pieces
      // come beside hers, never pushed, deduplicated nor deleted by her.
      me.extras = {};
      await Promise.all(me.lists.filter((l) => (l.memberIDs || []).length).map(async (l) => {
        try {
          const found = viaBridge() ? await Bridge().listItems(l.creatorID, l.id) : await itemsInList(l.id);
          me.extras[l.id] = found.filter((it) => it.n && it.o && it.o !== me.id).map((it) => Object.assign(it, { _visited: true }));
        } catch (e) { console.log("shared list pieces", e); }
      }));
      const unnamed = [...new Set(pending.map((l) => l.creatorID).filter((x) => x && !me.pendingNames[x]))];
      if (unnamed.length && viaBridge()) {
        for (const pr of await Bridge().profiles(unnamed).catch(() => [])) if (pr.o && pr.n) me.pendingNames[pr.o] = pr.n;
      } else for (const id of unnamed) {
        const pr = await queryAll({ recordType: "Profile", filterBy: [{ fieldName: "ownerID", comparator: "EQUALS", fieldValue: { value: id } }] }, { resultsLimit: 5, desiredKeys: ["displayName", "handle"] }).catch(() => []);
        const named = pr.map((r) => v(r, "displayName")).find((n) => n);
        if (named) me.pendingNames[id] = named;
      }
      // Someone new (MemberDoor.existingProfiles): her profile could be read and
      // there is none, and the server knows no member by her id.
      const onServer = !!(member && member.profile && member.profile.h);
      // Each of her pieces' post counter (SED-1012).
      me.wants = new Map();
      for (const p of (member && member.items) || []) if (p.u && typeof p.wn === "number") me.wants.set(p.id, p.wn);
      let profiles = profilesRead || [], unsure = !profilesRead;
      if (profilesRead && !profilesRead.length && !onServer && keptHandle()) {
        const st = await handleState(keptHandle());
        if (st.record && st.state === "available") profiles = [st.record];
        else if (st.state === "error") unsure = true;
      }
      me.newcomer = !unsure && !profiles.length && !onServer;
      const p = profiles.find((x) => x.h && x.h !== "wtd-you") || profiles[0] || null;
      me.profile = {
        h: (p && p.h) || (member && member.profile && member.profile.h) || "",
        n: (p && p.n) || (member && member.profile && member.profile.n) || "",
        fr: (member && member.profile && member.profile.fr) || 0, fg: (member && member.profile && member.profile.fg) || 0,
        avatarURL: (p && p.avatarURL) || null, emoji: (p && p.emoji) || null, b: (p && p.b) || null,
        cu: (p && p.cu) || null,
        mf: (p && p.mf) || null,
      };
    }
    me.loaded = true;
    me.fromSnapshot = false;
    keepSnapshot();
    if (!DEMO) for (const l of me.lists.filter((x) => !isShared(x) && x.memberIDs.length)) readMemberWords(l).catch((e) => console.log("members' words", e));
    if (!DEMO) santaRefresh();
    chatRefresh();
  } catch (e) {
    console.log("wishes load failed", e);
    // Her last list stays on screen when the refresh fails; the error only
    // shows when there is nothing to show.
    if (!me.fromSnapshot) me.error = String(e && (e.message || e));
  }
  me.loading = false;
  paint();
  // Activity names her pieces and shows their photos (SED-1099).
  if (window.Friends && window.Friends.piecesKnown) window.Friends.piecesKnown();
  if (window.riverRefresh) window.riverRefresh();
  // Someone new is walked in first; so is one who left the entrance half way
  // (the app's hasOnboarded), once her profile could be read again.
  if (me.loaded && !DEMO && (me.newcomer || (entering() && me.profile && me.profile.h))) openEntrance();
  else { askNextShare(); if (me.loaded && !DEMO && window.askStartOnce) window.askStartOnce(); }
  if (me.loaded && !DEMO && !me.newcomer) { followProfileMoney(); followProfileSide(); }
}

/// Her last Wishlist, kept in this browser like the app keeps hers on the
/// phone (WishlistStore's local copy): a refresh shows it at once, then the
/// fresh one replaces it. One per member, dropped when she signs out.
const SNAP = "wantd.snapshot.v2.";   // v2: the lists carry their occasion
function keepSnapshot() {
  if (DEMO || !me.id || !me.profile || !me.profile.h) return;
  try { localStorage.setItem(SNAP + me.id, JSON.stringify({ at: Date.now(), profile: me.profile, items: me.items, lists: me.lists, listOrder: me.listOrder, extras: me.extras })); } catch (e) {}
}
function restoreSnapshot() {
  if (DEMO) return;
  try {
    const s = JSON.parse(localStorage.getItem(SNAP + me.id) || "null");
    if (!s || !s.profile || !Array.isArray(s.items) || !Array.isArray(s.lists)) return;
    me.profile = s.profile; me.items = s.items; me.lists = s.lists; me.listOrder = s.listOrder || []; me.extras = s.extras || {};
    me.loaded = true; me.fromSnapshot = true;
  } catch (e) {}
}
function dropSnapshots() {
  try { for (const k of Object.keys(localStorage)) if (k.startsWith("wantd.snapshot.")) localStorage.removeItem(k); } catch (e) {}
}

/// Her money belongs to her profile (SED-1002, Agathe 24/11: "une devise suit
/// un profil"), as on her iPhone: the profile's money becomes this browser's;
/// a profile without one yet takes this browser's, once.
async function followProfileMoney() {
  const p = me.profile;
  if (!p || !p.h) return;
  if (p.cu) {
    if (p.cu === VIEWER) return;
    try { localStorage.setItem(CURRENCY_KEY, p.cu); } catch (e) { return; }
    // Every price on the page was written in the other money: the same fresh
    // start as a change made in Edit profile.
    location.reload();
    return;
  }
  try {
    if (viaBridge()) await Bridge().putProfile({ handle: p.h, displayName: p.n, currency: VIEWER });
    else {
      const got = await db().fetchRecords([{ recordName: "profile-" + p.h }]);
      const r = got.records && got.records[0];
      if (!r || !r.fields || v(r, "ownerID") !== me.id || v(r, "currency")) return;
      const out = await db().saveRecords([{ recordType: "Profile", recordName: r.recordName, recordChangeTag: r.recordChangeTag, fields: { currency: f(VIEWER, "STRING") } }]);
      if (out.hasErrors) return;
    }
    p.cu = VIEWER;
  } catch (e) { console.log("profile money not written", e); }
}

/// Whose pieces her feed shows belongs to her profile too (SED-1029): the
/// profile's word becomes this browser's; a profile without one takes this
/// browser's, once; a new word is written at once (keepMadeFor).
const SIDE_WORDS = { w: "women", m: "men", "": "everyone" };
const sideOfWord = (word) => word === "women" ? "w" : word === "men" ? "m" : word === "everyone" ? "" : null;
function browserSide() { try { const k = localStorage.getItem("wantd.feed.madeFor"); return k === "w" || k === "m" ? k : ""; } catch (e) { return ""; } }
async function writeProfileSide(word) {
  const p = me.profile;
  if (!p || !p.h || p.mf === word) return;
  try {
    if (viaBridge()) await Bridge().putProfile({ handle: p.h, displayName: p.n, madeFor: word });
    else {
      const got = await db().fetchRecords([{ recordName: "profile-" + p.h }]);
      const r = got.records && got.records[0];
      if (!r || !r.fields || v(r, "ownerID") !== me.id) return;
      const out = await db().saveRecords([{ recordType: "Profile", recordName: r.recordName, recordChangeTag: r.recordChangeTag, fields: { madeFor: f(word, "STRING") } }]);
      if (out.hasErrors) return;
    }
    p.mf = word;
  } catch (e) { console.log("profile side not written", e); }
}
async function followProfileSide() {
  const p = me.profile;
  if (!p || !p.h) return;
  const raw = sideOfWord(p.mf);
  if (raw === null) return writeProfileSide(SIDE_WORDS[browserSide()]);
  if (raw !== browserSide() && typeof setMadeFor === "function") setMadeFor(raw);
}

// ---------------------------------------------------------------------------
// The screen.
// ---------------------------------------------------------------------------
const isHad = (it) => it.st === "purchased" && it.rb === me.id;
function shown() {
  let list = me.items.slice();
  if (me.shelf) list = list.filter(isHad);
  else {
    list = list.filter((it) => !isHad(it));
    if (me.listID) list = list.filter((it) => (it.l || []).includes(me.listID)).concat(me.extras[me.listID] || []);
  }
  if (me.budget) {
    // Items without a known price are kept (ContentView.filtered(budgetRange:)).
    const [lo, hi] = me.budget;
    list = list.filter((it) => { const a = viewerAmount(it); return a == null ? true : a >= lo && a <= hi; });
  }
  const by = {
    // Her stars always open the list (SED-1003, Agathe 24/11/2026).
    manual: (a, b) => (b.mw ? 1 : 0) - (a.mw ? 1 : 0) || a.si - b.si || b.at - a.at,
    recent: (a, b) => b.at - a.at, oldest: (a, b) => a.at - b.at,
    priceAsc: (a, b) => (viewerAmount(a) ?? Infinity) - (viewerAmount(b) ?? Infinity),
    priceDesc: (a, b) => (viewerAmount(b) ?? -1) - (viewerAmount(a) ?? -1),
  }[me.sort] || ((a, b) => a.si - b.si);
  return list.sort(by);
}
function viewerAmount(it) {
  if (typeof it.pa !== "number" || !it.pc) return null;
  const cur = it.pc.toUpperCase();
  if (VIEWER && cur !== VIEWER && rates && rates[cur] > 0 && rates[VIEWER]) return it.pa / rates[cur] * rates[VIEWER];
  return it.pa;
}
/// What these pieces would cost together, in her money, round; null when
/// none has a price the rates can carry (SED-916, the app's total of a list).
function listTotal(items) {
  let sum = 0, priced = 0;
  for (const it of items) {
    if (typeof it.pa !== "number" || it.pa <= 0) continue;
    const cur = (it.pc || VIEWER || "").toUpperCase();
    let v = it.pa;
    if (VIEWER && cur !== VIEWER) { if (!(rates && rates[cur] > 0 && rates[VIEWER])) continue; v = it.pa / rates[cur] * rates[VIEWER]; }
    sum += v; priced++;
  }
  return priced ? money(Math.round(sum), VIEWER || "EUR") : null;
}
/// "X wants for $Y" (Agathe, 22/11), large, under the lists: the list in view.
function paintTotal(node, items) {
  const t = listTotal(items);
  node.hidden = false;
  // Piste A (Agathe, 24/11/2026): the words stay quiet, the amount speaks
  // like the cards' prices, serif italic in ink, as in the app's WantsLine.
  const line = W.wantsN(items.length) + (t ? W.forTotal(t) : "");
  const at = t ? line.lastIndexOf(t) : -1;
  node.textContent = "";
  if (at < 0) { node.textContent = line; return; }
  node.appendChild(document.createTextNode(line.slice(0, at)));
  node.appendChild(el("span", "amount", t));
  node.appendChild(document.createTextNode(line.slice(at + t.length)));
}
// Her own pieces: the counter of each one's post, as the worker's page of
// her pieces gives it (SED-1012: one counter a post, the same number her
// rewanters see on their copy). Her own record only knows who wanted it
// straight from her. A piece the worker does not show keeps the count as
// it was.
const wantedCount = (it) => me.wants && me.wants.has(it.id) ? me.wants.get(it.id) : river.counts.get(urlKey(it.u)) || (it.aw ? it.aw.length : 0);

/// This browser's own handle, for the /@ pages: the link of her wishlist
/// opens her Wishlist here, someone else's opens that member in Friends.
const ME_HANDLE = "wantd.me.handle";
function rememberHandle() {
  if (DEMO) return;
  try {
    if (me.id && me.profile && me.profile.h) localStorage.setItem(ME_HANDLE, me.profile.h.toLowerCase());
    else if (!me.id) localStorage.removeItem(ME_HANDLE);
  } catch (e) {}
}
let pendingListID = "";
function paint() {
  if (pendingListID && me.loaded) {
    const l = me.lists.find((x) => String(x.id).toUpperCase() === pendingListID);
    if (l) { me.listID = l.id; me.shelf = false; }
    pendingListID = "";
  }
  const sec = $("wishes");
  const signedIn = !!me.id;
  rememberHandle();
  if (window.prettify) window.prettify();
  $("wDoor").hidden = signedIn || !authKnown;
  // Her page shows once there is something of hers to show: never an empty
  // "Founder" header while iCloud answers (Agathe, 24/11/2026).
  $("wHome").hidden = !signedIn || !(me.loaded || me.error);
  if (!signedIn) return;
  // The header.
  const p = me.profile || {};
  const av = $("wAvatar"); av.innerHTML = ""; av.className = "wavatarbox";
  av.appendChild(avatarNode({ n: p.n, h: p.h, e: p.emoji, avatarURL: p.avatarURL }, 40));
  $("wName").textContent = p.n || "";
  $("wFounder").hidden = me.id !== FOUNDER;
  const count = me.items.filter((it) => !isHad(it)).length;
  // Her followers, one tap away (SED-1098): underlined as every way in.
  const facts = $("wFacts"); facts.textContent = p.h ? `@${p.h} · ` : "";
  if (p.h) { const b = el("button", null, W.followersN(p.fr || 0)); b.type = "button"; b.addEventListener("click", () => go({ tab: "followers" })); facts.appendChild(b); }
  // The list tabs.
  const tabs = $("wTabs"); tabs.innerHTML = "";
  const tab = (title, active, opts) => {
    const b = el("button", "wtab" + (active ? " on" : "")); b.type = "button";
    if (opts && opts.locked) b.appendChild(lockIcon());
    if (opts && opts.shared) b.appendChild(peopleIcon());
    b.appendChild(el("span", null, title));
    return b;
  };
  const allB = tab(W.all, !me.shelf && !me.listID); allB.addEventListener("click", () => { me.shelf = false; me.listID = null; paintWall(); paintTabs(); });
  tabs.appendChild(allB);
  for (const l of me.lists.filter((x) => !x.isMain)) {
    const active = !me.shelf && me.listID === l.id;
    const b = tab(l.name, active, { locked: l.isPrivate, shared: l.memberIDs.length > 0 });
    b.dataset.id = l.id;
    b.addEventListener("click", () => { me.shelf = false; me.listID = l.id; paintWall(); paintTabs(); });
    tabs.appendChild(b);
    if (active && !DEMO) { const e = el("button", "wedit", W.edit); e.type = "button"; e.addEventListener("click", () => openListSheet(l)); tabs.appendChild(e); }
  }
  // What the list in view would cost (SED-916): hers and, on a visit, anyone's.
  if (me.shelf) $("wTotal").hidden = true; else paintTotal($("wTotal"), shown());
  const kept = !me.shelf && me.listID ? occasionLine(me.lists.find((x) => x.id === me.listID)) : "";
  $("wOccasion").textContent = kept; $("wOccasion").hidden = !kept;
  if (me.items.some(isHad)) { const g = tab(W.granted, me.shelf); g.addEventListener("click", () => { me.shelf = true; me.listID = null; paintWall(); paintTabs(); }); tabs.appendChild(g); }
  if (!DEMO) { const plus = el("button", "wplus"); plus.type = "button"; plus.setAttribute("aria-label", W.newList); plus.innerHTML = '<svg viewBox="0 0 12 12"><path d="M6 1.5v9M1.5 6h9"/></svg>'; plus.addEventListener("click", () => openListSheet(null)); tabs.appendChild(plus); }
  // Sort, filter, grid.
  $("wSortValue").textContent = me.sort === "manual" ? "" : { recent: W.sortNewest, oldest: W.sortOldest, priceAsc: W.sortPriceUp, priceDesc: W.sortPriceDown }[me.sort];
  $("wFilterValue").textContent = me.budget ? "· " + W.on : "";
  viewsInto($("wGrid"), me.view);
  $("wAdd").hidden = DEMO;
  // The promise line (SED-611), museum grammar: one sentence, the act underlined.
  const pl = $("wPledges"); pl.innerHTML = "";
  for (const p of me.pledges.filter((x) => x.status === "offered")) {
    const b = el("button", "wpledge"); b.type = "button";
    b.appendChild(document.createTextNode(W.offersYou(p.fromName, money(p.amount, p.currencyCode))));
    b.appendChild(el("span", "act", W.choosePiece));
    b.addEventListener("click", () => openPledgeChoose(p));
    pl.appendChild(b);
  }
  // A name waiting (SED-603): called out until she has seen it.
  for (const d of me.santa.filter((x) => !santaLeft(x.group) && santaSeen(x.group) < x.round)) {
    const b = el("button", "wpledge"); b.type = "button";
    b.append(W.santaWaiting, el("span", "act", W.santaSee));
    b.addEventListener("click", () => openSanta(d.group));
    pl.appendChild(b);
  }
  pl.hidden = !pl.childElementCount;
  paintWall();
}

/// A promise's conversion into the viewer's money, as CurrencyService does it.
function viewerMoney(amount, code) {
  const cur = String(code || "").toUpperCase();
  if (VIEWER && cur !== VIEWER && rates && rates[cur] > 0 && rates[VIEWER]) return amount / rates[cur] * rates[VIEWER];
  return amount;
}
/// She picks the piece a promise becomes (PledgeChooseSheet): hers, not had,
/// on a public list or none, priced within the promise plus 15 percent (a
/// price unknown stays choosable); a dearer piece shows the gap, with sobriety.
function openPledgeChoose(p) {
  const promise = money(p.amount, p.currencyCode);
  const ceiling = viewerMoney(p.amount, p.currencyCode) * 1.15;
  const privateIDs = new Set(me.lists.filter((l) => l.isPrivate).map((l) => l.id));
  const choosable = me.items.filter((it) => {
    if (isHad(it)) return false;
    if ((it.l || []).length && (it.l || []).every((id) => privateIDs.has(id))) return false;
    const mine = viewerAmount(it);
    return mine == null ? true : mine <= ceiling;
  });
  openSheet((panel) => {
    const head = el("div", "whead left");
    head.appendChild(el("h2", "wtitle", W.offersYou(p.fromName, promise)));
    head.appendChild(el("p", "wsub", W.chooseLine));
    // The way out, one underlined line as the app says it (SED-976): the
    // promise leaves her list, the giver is not told.
    const out = el("button", "wsubact", W.declinePromise); out.type = "button";
    out.addEventListener("click", () => {
      alertBox(W.declinePromiseAsk, W.leavesUntold(p.fromName), W.decline, async () => {
        let ok = false;
        try {
          if (viaBridge()) { await Bridge().dismissPledge(p.token); ok = true; }
          else { const res = await fetch(API + "/pledge-dismiss", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token: p.token }) }); const j = await res.json(); ok = res.ok && j.ok === true; }
        } catch (e) { ok = false; }
        if (!ok) throw new Error(W.didNotGo + " " + W.checkConn);
        p.status = "dismissed"; closeSheet(); paint();
      });
    });
    head.appendChild(out);
    panel.appendChild(head);
    const list = el("div", "wpledgelist"); panel.appendChild(list);
    for (const it of choosable) {
      const row = el("button", "wpledgerow"); row.type = "button";
      const ph = el("div", "wthumbbox"); const srcs = photoSources(it);
      if (srcs.length) { const img = el("img"); img.alt = ""; img.referrerPolicy = "no-referrer"; let k = 0; img.onerror = () => { k += 1; if (k < srcs.length) img.src = srcs[k]; else img.remove(); }; img.src = srcs[0]; ph.appendChild(img); }
      row.appendChild(ph);
      const txt = el("div", "wpledgetxt"); txt.appendChild(el("div", "name", it.n || ""));
      const price = priceOf(it); if (price) txt.appendChild(el("div", "num price", price));
      const mine = viewerAmount(it), promised = viewerMoney(p.amount, p.currencyCode);
      if (mine != null && mine > promised + 0.01 && price) txt.appendChild(el("div", "gap", W.promiseCovers(promise, price)));
      row.appendChild(txt);
      row.addEventListener("click", () => {
        alertBox(W.chooseThisOne, W.willSee(p.fromName), W.chooseIt, async () => {
          let ok = false;
          try {
            if (viaBridge()) { await Bridge().choosePledge(p.token, it.id); ok = true; }
            else { const res = await fetch(API + "/pledge-choose", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token: p.token, itemID: it.id }) }); const j = await res.json(); ok = res.ok && j.ok === true; }
          } catch (e) { ok = false; }
          if (!ok) throw new Error(W.didNotGo + " " + W.checkConn);
          p.status = "chosen"; closeSheet(); paint();
        });
      });
      list.appendChild(row);
    }
  });
}
function paintTabs() { paint(); }

/// Her own order, by hand (iOS WishlistStore.place, SED-1127): one order, in
/// All as in each list. The piece takes a number between its two neighbours:
/// one write, however many she keeps (order.js).
const entryOf = (x) => ({ id: x.id, index: x.si, at: x.at, star: !!x.mw, fixed: x.o !== me.id });
const ownOrder = () => me.sort === "manual" && !me.shelf;
async function placePiece(id, slot) {
  const it = me.items.find((x) => x.id === id); if (!it) return;
  const others = shown().filter((x) => x.id !== id), known = new Set(me.items.map((x) => x.id));
  const written = window.WantdOrder.place(entryOf(it), slot, others.map(entryOf), me.items.concat(others.filter((x) => !known.has(x.id))).map(entryOf));
  const changed = me.items.filter((x) => written.has(x.id));
  for (const x of changed) x.si = written.get(x.id);
  if (!changed.length || DEMO) return;
  try {
    if (viaBridge()) { for (const x of changed) await Bridge().saveItem(x.id, bridgeBody(x, { sortIndex: x.si })); }
    else for (let i = 0; i < changed.length; i += 50) {
      const recs = changed.slice(i, i + 50).map((x) => ({ recordType: "Item", recordName: x.id, recordChangeTag: x._tag, fields: { sortIndex: f(x.si, "DOUBLE") } }));
      const res = await db().saveRecords(recs);
      if (res.hasErrors) throw new Error(res.errors.map((e) => e.ckErrorCode).join(", "));
      for (const r of res.records) { const x = me.items.find((y) => y.id === r.recordName); if (x) x._tag = r.recordChangeTag; }
    }
    keepSnapshot();
  } catch (e) { console.log("reorder failed", e); load(); }
}
const topSlot = (it) => window.WantdOrder.clamp(0, !!it.mw, shown().filter((x) => x.id !== it.id).map(entryOf));
/// The same, without the slide: null where it says nothing.
function moveToTopLine(it) {
  if (!ownOrder() || it.o !== me.id || isHad(it)) return null;
  const now = shown().findIndex((x) => x.id === it.id);
  if (now < 0 || now === topSlot(it)) return null;
  return quietLine(W.moveToTop, () => { placePiece(it.id, 0); closePiece(); paintWall(); scrollTo({ top: 0, behavior: "smooth" }); });
}

/// Her lists in her order (iOS placeList, SED-1117), written on her profile,
/// that field alone: a shared list's place among HER tabs is hers.
const inOrder = (lists) => window.WantdOrder.arrange(lists, me.listOrder);
async function placeList(id, slot) {
  const named = me.lists.filter((x) => !x.isMain).map((x) => x.id), next = named.filter((x) => x !== id);
  next.splice(Math.max(0, Math.min(slot, next.length)), 0, id);
  if (next.join() === named.join()) return;
  me.listOrder = next; me.lists = inOrder(me.lists);
  paintTabs();
  const p = me.profile;
  if (DEMO || !p || !p.h) return;
  try {
    if (viaBridge()) await Bridge().saveListOrder(next);
    else {
      const got = await db().fetchRecords([{ recordName: "profile-" + p.h }]);
      const r = got.records && got.records[0];
      if (!r || !r.fields || v(r, "ownerID") !== me.id) throw new Error("profile not read");
      const out = await db().saveRecords([{ recordType: "Profile", recordName: r.recordName, recordChangeTag: r.recordChangeTag, fields: { listOrder: f(next, "STRING_LIST") } }]);
      if (out.hasErrors) throw new Error(out.errors.map((e) => e.ckErrorCode).join(", "));
    }
    keepSnapshot();
  } catch (e) { console.log("lists order not written", e); }
}

/// Hold, then slide (iOS HoldAndDrag): once for the wall, once for the tabs;
/// both elements live as long as the page.
function wireReorder() {
  const host = $("wWall"), tabs = $("wTabs");
  window.WantdOrder.wire(host, {
    selector: ".card, .moodcell",
    order: () => shown().map((x) => x.id),
    mayMove: (id) => ownOrder() && me.items.some((x) => x.id === id && x.o === me.id),
    allowed: (slot, id) => { const it = me.items.find((x) => x.id === id); return window.WantdOrder.clamp(slot, !!it.mw, shown().filter((x) => x.id !== id).map(entryOf)); },
    show: (ids) => {
      const nodes = new Map([...host.querySelectorAll(".card, .moodcell")].map((n) => [n.dataset.id, n])), at = new Map(shown().map((x) => [x.id, x]));
      const heights = wall.cols.map(() => 0); let k = 0;
      for (const id of ids) {
        const n = nodes.get(id), it = at.get(id); if (!n || !it) continue;
        let c = 0;
        if (me.view === "moodboard") { c = k % heights.length; k += 1; }
        else { for (let j = 1; j < heights.length; j++) if (heights[j] < heights[c]) c = j; heights[c] += ratioOf(it) * 100 + 92; }
        wall.cols[c].appendChild(n);
      }
    },
    // The cards already stand where she put them: nothing is torn down.
    drop: (id, slot) => { placePiece(id, slot); wallKey = keyOfWall(shown()); },
  });
  window.WantdOrder.wire(tabs, {
    selector: ".wtab[data-id]", sideways: true,
    order: () => me.lists.filter((x) => !x.isMain).map((x) => x.id),
    mayMove: () => true, allowed: (slot) => slot,
    show: (ids) => {
      const nodes = new Map([...tabs.querySelectorAll(".wtab[data-id]")].map((n) => [n.dataset.id, n]));
      let after = tabs.firstElementChild;
      for (const id of ids) {
        const n = nodes.get(id); if (!n) continue;
        const edit = n.nextElementSibling && n.nextElementSibling.classList.contains("wedit") ? n.nextElementSibling : null;
        after.after(n); after = n;
        if (edit) { after.after(edit); after = edit; }
      }
    },
    held: DEMO ? null : (id) => { const l = me.lists.find((x) => x.id === id); if (l) openListSheet(l); },
    drop: (id, slot) => placeList(id, slot),
  });
}
/// The pieces a carousel is made from (SharePreviewSheet.carouselItems,
/// SED-786): the list she has open, whoever it is shown to (she picks each
/// piece, and only pictures leave), or all that her page shows. What she
/// already has is no longer wanted. In her own order, her stars first.
function carouselItems(whole) {
  const open = !whole && me.listID && me.lists.find((x) => x.id === me.listID && !x.isMain);
  const seen = new Set(me.lists.filter((x) => !x.isPrivate).map((x) => x.id));
  return me.items
    .filter((it) => !isHad(it) && hasPhoto(it) && (open ? (it.l || []).includes(open.id) : DEMO || (it.l || []).some((id) => seen.has(id))))
    .sort((a, b) => (b.mw ? 1 : 0) - (a.mw ? 1 : 0) || a.si - b.si || b.at - a.at);
}
/// Share (SharePreviewSheet): what the link opens, seen and said before it
/// leaves, then her page as a story, as pictures, or its link. The list she
/// has open travels alone, or her whole profile instead; an "Only me" list
/// never travels.
function askShare() {
  const h = me.profile && me.profile.h;
  if (!h) return;
  const open = me.listID && me.lists.find((x) => x.id === me.listID && !x.isMain) || null;
  const travels = open && (!open.isPrivate || open.friendsOnly) ? open : null;
  const shows = new Set(me.lists.filter((x) => !x.isPrivate).map((x) => x.id));
  let whole = false;
  openSheet((panel) => {
    panel.classList.add("share");
    const view = el("div", "shview"), foot = el("div", "shfoot"); panel.append(view, foot);
    const draw = () => {
      const list = whole ? null : travels;
      const pieces = me.items.filter((it) => list ? (it.l || []).includes(list.id) : DEMO || (it.l || []).some((id) => shows.has(id)))
        .sort((a, b) => (b.mw ? 1 : 0) - (a.mw ? 1 : 0) || a.si - b.si || b.at - a.at);
      const wants = pieces.filter((it) => !isHad(it));
      view.innerHTML = "";
      const top = el("div", "shtop"), who = el("div");
      top.append(avatarNode({ n: me.profile.n, h, e: me.profile.emoji, avatarURL: me.profile.avatarURL }, 40), who);
      who.append(el("b", null, me.profile.n || h), el("i", null, "@" + h)); view.appendChild(top);
      if (list) view.appendChild(el("h2", "shlist", list.name));
      if (list && occasionLine(list)) view.appendChild(el("p", "wocline", occasionLine(list)));
      const total = el("p", "wtotal"); view.appendChild(total); paintTotal(total, wants);
      if (wants.length) { const host = el("div", "wall"); view.appendChild(host); makeWallWith(host, REGULAR.matches ? 3 : 2).add(wants.slice(0, 24), { star: true }); host.inert = true; }
      else view.appendChild(el("p", "state serif", W.nothingHere));
      foot.innerHTML = "";
      const note = el("p", "shnote", list && list.friendsOnly ? W.friendsLink(list.name) : list ? W.onlyListVisible(list.name) : open && !travels ? W.listStaysPrivate : W.profileFromLink);
      note.setAttribute("role", "status"); foot.appendChild(note);
      const story = bar(W.shareStory, () => fromCarousel((C) => C.story(story, pieces.filter(hasPhoto), { name: me.profile.n || h, handle: h.toLowerCase(), wants: W.wantsN(pieces.length) }))); foot.appendChild(story);
      const pictures = carouselItems(whole);
      if (pictures.length) { const c = bar(W.shareCarousel, () => openCarousel(whole)); c.classList.add("glass"); foot.appendChild(c); }
      const link = bar(W.shareLink, async () => { if (await shareMine(list)) { link.textContent = W.copied; setTimeout(() => { link.textContent = W.shareLink; }, 1800); } }); link.classList.add("glass"); foot.appendChild(link);
      if (travels) { const other = quietLine(whole ? W.onlyListInstead(travels.name) : W.wholeProfile, () => { whole = !whole; draw(); }, true); other.classList.add("shother"); foot.appendChild(other); }
    };
    draw();
  });
}
/// The pictures' own file, read the first time she asks for one.
function fromCarousel(then) {
  if (window.WantdCarousel) { then(window.WantdCarousel); return; }
  const s = document.createElement("script");
  s.src = "/feed/carousel.js?v=2"; s.onload = () => then(window.WantdCarousel); s.onerror = () => { s.remove(); closeSheet(); };
  document.head.appendChild(s);
}
function openCarousel(whole) {
  const show = () => openSheet((panel) => window.WantdCarousel.build(panel, carouselItems(whole), me.profile.h.toLowerCase(), { el, W, bar }));
  fromCarousel(show);
}
/// Her wishlist, passed on as the app does: the link of her page, or of the
/// one list. True when the link was copied rather than handed to the system.
async function shareMine(l) {
  const h = me.profile && me.profile.h;
  if (!h) return false;
  const url = "https://wantd.sedonatech.uk/@" + h.toLowerCase() + (l ? "?list=" + String(l.id).toLowerCase() : "");
  if (navigator.share && matchMedia("(pointer: coarse)").matches) {
    try { await navigator.share({ title: W.shareTitle((me.profile && me.profile.n) || h), text: W.shareText, url }); } catch (e) {}
    return false;
  }
  try { await navigator.clipboard.writeText(url); } catch (e) { return false; }
  return true;
}
let wallKey = "";
const keyOfWall = (list) => JSON.stringify([me.loading && !me.loaded, me.error || "", me.shelf, me.listID, me.view, viewColumns(me.view), !!me.budget,
  list.map((it) => [it.id, it.st, it.n, it.pt, it.i, it.ia, it.rb, it.note ? 1 : 0, it.gift ? 1 : 0, it.l, wantedCount(it)])]);
/// Her words over every list at once (SED-1137), the co-members' pieces of a
/// shared list included, in the order of her own; what she already has comes
/// last. The app's rule (SearchWords): every word of two letters, in the
/// name, the maker, the shop or its address, singular or plural.
const plainWords = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function found(words) {
  const tokens = plainWords(words).split(/\s+/).filter((t) => [...t].length >= 2);
  if (!tokens.length || !me.id) return [];
  const seen = new Set();
  const list = me.items.concat(...Object.values(me.extras || {})).filter((it) => {
    if (!it || seen.has(it.id)) return false; seen.add(it.id);
    let host = ""; try { host = new URL(it.u).hostname.replace(/^www\./, ""); } catch (e) {}
    const hay = plainWords([it.n, it.b, it.s, host].join(" "));
    return tokens.every((t) => hay.includes(t) || (t.endsWith("s") && hay.includes(t.slice(0, -1))));
  }).sort((a, b) => (b.mw ? 1 : 0) - (a.mw ? 1 : 0) || a.si - b.si || b.at - a.at);
  return list.filter((it) => !isHad(it)).concat(list.filter(isHad));
}
function paintWall() {
  if (window.wantdRefound) window.wantdRefound();
  const host = $("wWall"), state = $("wState");
  const list = shown();
  // The same picture as last time stays as it is: no card is torn down to
  // be rebuilt (every photo would blink on each return to the tab).
  const key = keyOfWall(list);
  if (key === wallKey && host.childElementCount) return;
  wallKey = key;
  host.classList.toggle("single", me.view === "single" && !REGULAR.matches); host.classList.toggle("mood", me.view === "moodboard");
  wall = makeWallWith(host, viewColumns(me.view));
  if (me.loading && !me.loaded) { state.hidden = false; state.className = "state"; state.innerHTML = '<div class="spin"></div>' + W.onTheirWay; host.hidden = true; return; }
  if (me.error) { state.hidden = false; state.className = "state serif"; state.textContent = me.error; host.hidden = true; return; }
  if (!list.length) {
    state.hidden = false; host.hidden = true;
    if (!me.items.length) { state.className = "state serif"; state.textContent = W.firstWant; return; }
    // What an empty tab says: a price filter hiding everything is a
    // different sentence from an empty shelf (HomeView.emptyShelfLine).
    const open = me.lists.find((x) => x.id === me.listID);
    state.className = "state shelf"; state.textContent = "";
    state.append(el("b", null, me.budget ? W.noneInRange : me.shelf ? W.shelfEmpty : open ? W.nothingIn(open.name) : W.nothingHere),
      el("span", null, me.budget ? W.widen : me.shelf ? W.shelfHint : W.fileHere));
    return;
  }
  state.hidden = true; host.hidden = false;
  if (me.view === "moodboard") { moodWall(wall, list); return; }
  wall.add(list, { counts: wantedCount, own: true, star: true });
}
/// The three ways to look at a list (WishView): a grid, one wide (a phone) or
/// four a row (a wide screen), and the moodboard, photos alone.
const viewColumns = (view) => view === "moodboard" ? (REGULAR.matches ? 5 : 2) : view === "single" ? (REGULAR.matches ? 4 : 1) : (REGULAR.matches ? 5 : 2);
function viewsInto(select, view) {
  const wide = String(REGULAR.matches);
  if (select.dataset.wide !== wide) {
    select.dataset.wide = wide; select.innerHTML = "";
    for (const [k, label] of [["grid", REGULAR.matches ? W.grid5 : W.grid2], ["single", REGULAR.matches ? W.grid4 : W.single1], ["moodboard", W.moodboard]]) { const o = el("option", null, label); o.value = k; select.appendChild(o); }
  }
  select.value = view;
}
/// Pictures only, dealt one after the other, each at its own shape within
/// the app's bounds (MoodboardCell).
function moodWall(wall, list) {
  list.filter(hasPhoto).forEach((it, i) => {
    const b = el("button", "moodcell"); b.type = "button"; b.dataset.id = it.id; b.setAttribute("aria-label", it.n || "");
    b.style.aspectRatio = String(1 / ratioOf(it));
    photoInto(b, it);
    const img = b.querySelector("img");
    if (img) img.addEventListener("load", () => { b.style.aspectRatio = String(Math.max(0.55, Math.min(1.6, img.naturalWidth / img.naturalHeight || 1))); });
    b.addEventListener("click", () => openPiece(it));
    wall.cols[i % wall.cols.length].appendChild(b);
  });
}
function makeWallWith(host, n) {
  const w = makeWall(host);
  w.count = n; host.innerHTML = ""; w.cols = []; w.heights = [];
  for (let i = 0; i < n; i++) { const c = el("div", "col"); host.appendChild(c); w.cols.push(c); w.heights.push(0); }
  return w;
}

/// The app's AvatarView: her photo, else her emoji, else the house's letter
/// picture (Avatar-A to Avatar-Z, served from /avatars), else her initial.
function avatarNode(p, size) {
  const a = el("div", "wavatar"); a.style.width = a.style.height = size + "px";
  const name = (p && (p.n || p.h)) || "";
  if (p && p.avatarURL) { const img = el("img"); img.src = p.avatarURL; img.alt = ""; img.referrerPolicy = "no-referrer"; a.appendChild(img); return a; }
  if (p && p.e) { const e = el("span", "emoji", p.e); e.style.fontSize = Math.round(size * 0.5) + "px"; a.appendChild(e); return a; }
  const folded = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
  const letter = (folded.match(/[A-Z]/) || [])[0];
  if (letter) { const img = el("img"); img.src = "/avatars/" + letter + ".jpg"; img.alt = ""; a.appendChild(img); return a; }
  const l = el("span", "letter", name.trim().charAt(0) || "?"); l.style.fontSize = Math.round(size * 0.4) + "px"; a.appendChild(l);
  return a;
}

function lockIcon() { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 12 12"); s.innerHTML = '<rect x="2.5" y="5.5" width="7" height="5.5" rx="1.2" fill="currentColor" stroke="none"/><path d="M4 5.5V4a2 2 0 0 1 4 0v1.5"/>'; s.classList.add("wicon"); return s; }
function peopleIcon() { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 14 12"); s.innerHTML = '<circle cx="5" cy="4" r="2.2"/><circle cx="10" cy="4.5" r="1.8"/><path d="M1 11c0-2.4 1.8-4 4-4s4 1.6 4 4M9 10.5c.3-1.6 1.4-2.6 2.8-2.6 1 0 1.9.6 2.2 1.6"/>'; s.classList.add("wicon"); return s; }

// ---------------------------------------------------------------------------
// Sheets: one quiet panel, centred on the Mac, from the foot on a phone.
// ---------------------------------------------------------------------------
let sheetOpen = null;
// The sheet as a step of the browser's history (SED-1100): the phone's Back,
// the browser's Back or a swipe from the edge close it, as in the best web
// apps, and never leave the page. Closed another way, it takes its step back.
let sheetEntry = false, sheetBackPending = false, sheetLater = [], sheetFrom = null;
function sheetPush() {
  if (sheetEntry) return;
  history.pushState(Object.assign({}, history.state || {}, { sheet: 1 }), "", location.href);
  sheetEntry = true;
}
function sheetUnpush() {
  if (!sheetEntry) return;
  sheetEntry = false; sheetBackPending = true;
  history.back();
}
/// The page's popstate asks first: true when the event was the sheet's own.
function sheetPop() {
  if (sheetBackPending) { sheetBackPending = false; const later = sheetLater.splice(0); later.forEach((f) => f()); return true; }
  if (sheetEntry) { sheetEntry = false; closeSheet(false, true); return true; }
  return false;
}
/// A step the page wants to take while the sheet's own is still going back.
function sheetSettling(fn) { if (!sheetBackPending) return false; sheetLater.push(fn); return true; }
/// Every sheet carries the thin cross top right, the way out of every screen
/// in the apps (SED-1100, Agathe 16 Dec 2026); a sheet that names its own
/// Cancel or Not now opens with { close: false }. Escape and the scrim close too.
function openSheet(build, { close = true } = {}) {
  // A sheet that follows another keeps its step and its way back.
  const following = sheetOpen;
  if (!following) sheetFrom = document.activeElement;
  closeSheet(true, following);
  const root = $("wSheet"), panel = $("wSheetPanel");
  panel.innerHTML = '<div class="grab"></div>';
  panel.classList.remove("budget", "sided", "chat", "better", "ask", "carousel", "share", "santa", "santaname"); root.classList.remove("budget");
  panel.style.bottom = ""; chat.paint = null;
  build(panel);
  if (close) {
    const x = el("button", "wclose"); x.type = "button"; x.setAttribute("aria-label", T.close);
    x.innerHTML = '<svg viewBox="0 0 12 12"><path d="M1 1 L11 11 M11 1 L1 11"/></svg>';
    x.addEventListener("click", () => closeSheet());
    panel.appendChild(x);
  }
  root.classList.add("on");
  requestAnimationFrame(() => requestAnimationFrame(() => { if (sheetOpen) root.classList.add("in"); }));
  holdPage(true);
  sheetOpen = true;
  sheetPush();
  const first = panel.querySelector("input, textarea, button");
  if (first && !REGULAR.matches) {} else if (first) first.focus({ preventScroll: true });
}
function closeSheet(now, keepStep) {
  const root = $("wSheet");
  if (!sheetOpen) { if (now) root.classList.remove("on", "in"); return; }
  sheetOpen = false;
  root.classList.remove("in");
  holdPage(false);
  setTimeout(() => { if (!sheetOpen) root.classList.remove("on"); }, now ? 0 : 320);
  if (keepStep) return;
  sheetUnpush();
  // The focus goes back where she was, as a keyboard expects.
  const from = sheetFrom; sheetFrom = null;
  if (from && from.isConnected && from.focus) from.focus({ preventScroll: true });
}
// Its scrim, a pull down on a phone, Escape: the page's layer().
layer($("wSheet"), $("wSheetPanel"), { isOpen: () => !!sheetOpen, close: () => closeSheet(), scrim: true, swipe: true, escape: true });
document.addEventListener("keydown", (e) => {
  // Tab stays inside the sheet while it is open.
  if (!sheetOpen || e.key !== "Tab") return;
  const panel = $("wSheetPanel");
  const all = [...panel.querySelectorAll('button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])')].filter((x) => !x.disabled && x.offsetParent !== null);
  if (!all.length) return;
  const first = all[0], last = all[all.length - 1];
  if (!panel.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
  else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

function capsuleField(iconSVG, input) {
  const wrap = el("label", "wcap");
  const ic = el("span", "wcapicon"); ic.innerHTML = iconSVG; wrap.appendChild(ic);
  wrap.appendChild(input);
  return wrap;
}
const LINK_ICON = '<svg viewBox="0 0 14 14"><path d="M6 8.5a2.5 2.5 0 0 0 3.5 0l2-2a2.5 2.5 0 0 0-3.5-3.5L7 4"/><path d="M8 5.5a2.5 2.5 0 0 0-3.5 0l-2 2A2.5 2.5 0 0 0 6 11l1-1"/></svg>';
const SHOP_ICON = '<svg viewBox="0 0 14 14"><path d="M2 6v6h10V6M1.5 3.5h11L13 6a2 2 0 0 1-4 0 2 2 0 0 1-4 0 2 2 0 0 1-4 0L1.5 3.5zM5.5 12V8.5h3V12"/></svg>';
// A pencil over its line (pencil.line), drawn in the same hairline.
const PENCIL_ICON = '<svg viewBox="0 0 14 14"><path d="M8.6 2.4l2 2L4.8 10.2l-2.6.6.6-2.6z"/><path d="M7.6 3.4l2 2"/><path d="M1.5 12.8h11"/></svg>';

/// What keeps a wish written by hand from being added, said as the apps say
/// it, or null: her words first, then her photo, then a price only if she
/// typed one (SED-1116).
function wishProblem(read, card) {
  if (!read.n) return W.writeYourWish;
  if (!card.hasPhoto()) return W.noPhoto;
  if (read.priceTyped && (!(read.pa > 0) || looksImpossible(read.pa, read.pc || VIEWER))) return W.wrongPrice;
  return null;
}

function labeled(title, input) {
  const b = el("div", "wfield");
  b.appendChild(el("div", "wlabel", title));
  b.appendChild(input);
  return b;
}
function textInput(value, placeholder, opts) {
  const i = el(opts && opts.multiline ? "textarea" : "input");
  if (!(opts && opts.multiline)) i.type = (opts && opts.type) || "text";
  i.value = value || ""; i.placeholder = placeholder || "";
  i.autocomplete = "off"; i.autocapitalize = (opts && opts.caps) || "sentences"; i.spellcheck = false;
  if (opts && opts.multiline) i.rows = 2;
  return i;
}
function currencySelect(value) {
  const s = el("select");
  const none = el("option", null, W.select); none.value = ""; s.appendChild(none);
  // Every money in the world, her usual ones first, as the app's wheel.
  for (const c of currencyChoices(value)) { const o = el("option", null, c.code + " · " + c.name); o.value = c.code; s.appendChild(o); }
  s.value = value || "";
  return s;
}
/// The money's code alone while the menu is shut, its name inside it.
function codeOver(select) {
  const box = el("label", "wcurbox"), code = el("span", null, "");
  const say = () => { code.textContent = select.value || W.select; code.classList.toggle("none", !select.value); };
  select.addEventListener("change", say); say();
  box.append(code, select);
  return box;
}
function bar(title, onClick) { const b = el("button", "wbar", title); b.type = "button"; b.addEventListener("click", onClick); return b; }
function quietLine(title, onClick, soft) { const b = el("button", "wline" + (soft ? " soft" : ""), title); b.type = "button"; b.addEventListener("click", onClick); return b; }

// The editable card, after a read or on an edit: photo, then the fields.
function editableCard(draft, opts) {
  const card = el("div", "wcard");
  // A wish written by hand (SED-1116): no shop, no link, its price hers to
  // give or not, its photo hers and required.
  const free = !!(opts && opts.free);
  const changed = () => { if (opts && opts.onChange) opts.onChange(); };
  const photo = el("div", "wphoto");
  const srcs = photoSources(draft);
  // Before her photo, one quiet frame that opens her pictures (on a phone,
  // the browser's own picker offers the camera beside them).
  const emptyFrame = () => {
    if (!free || photo.querySelector("img, .wphotoadd")) return;
    photo.classList.add("empty");
    const add = el("button", "wphotoadd"); add.type = "button";
    add.innerHTML = '<svg viewBox="0 0 26 22" aria-hidden="true"><rect x="1" y="1" width="24" height="20" rx="3"/><circle cx="8.5" cy="7.5" r="2"/><path d="M1.5 17.5l6.5-6 5 4.5 4-3.5 7.5 6.5"/></svg>';
    add.appendChild(el("u", null, W.addPhoto));
    add.addEventListener("click", () => file.click());
    photo.appendChild(add);
  };
  if (srcs.length) {
    const img = el("img"); img.alt = ""; img.referrerPolicy = "no-referrer";
    let k = 0; img.onerror = () => { k += 1; if (k < srcs.length) img.src = srcs[k]; else { img.remove(); emptyFrame(); framed(); changed(); } };
    img.src = srcs[0]; photo.appendChild(img);
  }
  card.appendChild(photo);
  // A photo of her own: chosen from her device, kept at 1 600 px at most,
  // as the app keeps a camera-roll picture (ImageDownsampler, 1 600).
  const pick = el("button", "wchip soft wpick", W.choosePhoto); pick.type = "button";
  const file = el("input"); file.type = "file"; file.accept = "image/*"; file.hidden = true;
  file.addEventListener("change", async () => {
    const chosen = file.files && file.files[0]; if (!chosen) return;
    try {
      const blob = await downsample(chosen, 1600);
      draft.photo = blob; draft.picked = false;
      const url = URL.createObjectURL(blob);
      const blank = photo.querySelector(".wphotoadd"); if (blank) blank.remove();
      photo.classList.remove("empty");
      let img = photo.querySelector("img");
      if (!img) { img = el("img"); img.alt = ""; photo.appendChild(img); }
      img.onerror = null; img.src = url; framed();
      card.querySelectorAll(".wthumb").forEach((x) => x.classList.remove("on"));
      changed();
    } catch (e) { console.log("photo", e); }
    file.value = "";
  });
  // Cut to the piece alone (ImageCropSheet): the frame is hers to draw.
  const cropWord = quietLine(W.crop, async () => {
    cropWord.disabled = true;
    let source = null;
    try { source = draft.photo ? await createImageBitmap(draft.photo) : await readablePhoto(draft); } catch (e) {}
    cropWord.disabled = false;
    // A shop that does not let its photo be read: there is nothing to cut.
    if (!source) { cropWord.hidden = true; return; }
    cropInto(card, photo, source, (blob) => {
      draft.photo = blob; draft.picked = false;
      const url = URL.createObjectURL(blob); let img = photo.querySelector("img");
      if (!img) { img = el("img"); img.alt = ""; photo.appendChild(img); }
      img.onerror = null; img.src = url;
      card.querySelectorAll(".wthumb").forEach((x) => x.classList.remove("on"));
    });
  });
  // Her own wish shows "Choose photo" once a photo is there: before, the
  // empty frame is the way to one.
  const framed = () => { const has = !!photo.querySelector("img"); cropWord.hidden = !has; pick.hidden = free && !has; };
  emptyFrame();
  framed();
  pick.addEventListener("click", () => file.click());
  const photoActs = el("div", "wphotoacts"); photoActs.append(pick, cropWord); card.append(photoActs, file);
  const whole = !!(opts && opts.whole);   // Edit: every field of the piece (EditItemSheet)
  const fields = el("div", "wfields");
  const name = textInput(draft.n, free ? W.wishPrompt : W.namePrompt, { multiline: true });
  const brand = textInput(draft.b || "", W.optional, { caps: "words" });
  const store = textInput(whole ? draft.s || "" : draft.s || draft.b || "", W.storePrompt, { caps: "words" });
  const link = textInput(draft.u || "", "https://…", { type: "url", caps: "none" });
  const amount = textInput(typeof draft.pa === "number" ? String(draft.pa) : "", "0", { type: "text" }); amount.inputMode = "decimal";
  // Her wish's money starts as her own, the viewer's currency.
  const cur = currencySelect(draft.pc || (free ? VIEWER || "" : ""));
  const note = textInput(draft.note || "", free ? W.detailsPrompt : W.notePrompt);
  fields.appendChild(labeled(free ? W.yourWish : W.productName, name));
  if (free) { /* no shop, no brand: a trip has neither */ }
  else if (whole) { const names = el("div", "wrow even"); names.append(labeled(W.brand, brand), labeled(W.store, store)); fields.appendChild(names); }
  else fields.appendChild(labeled(W.storeOrBrand, store));
  const row = el("div", "wrow"); row.appendChild(labeled(free ? W.priceIfYouLike : W.amount, amount)); row.appendChild(labeled(W.currency, codeOver(cur))); fields.appendChild(row);
  fields.appendChild(labeled(free ? W.details : W.note, note));
  if (whole && !free) fields.appendChild(labeled(W.originalLink, link));
  for (const x of [name, amount]) x.addEventListener("input", changed);
  cur.addEventListener("change", changed);
  card.appendChild(fields);
  // Other pictures the page offered, one tap to choose.
  if (draft.ic && draft.ic.length > 1) {
    const strip = el("div", "wstrip");
    for (const u of draft.ic.slice(0, 12)) {
      const b = el("button", "wthumb" + (u === draft.i ? " on" : "")); b.type = "button";
      const im = el("img"); im.src = u; im.alt = ""; im.referrerPolicy = "no-referrer"; im.loading = "lazy"; im.onerror = () => b.remove();
      b.appendChild(im);
      b.addEventListener("click", () => { draft.i = u; draft.picked = true; draft.photo = null; cropWord.hidden = false; strip.querySelectorAll(".wthumb").forEach((x) => x.classList.toggle("on", x === b)); const big = photo.querySelector("img"); if (big) big.src = u; });
      strip.appendChild(b);
    }
    card.appendChild(strip);
  }
  if (opts && opts.already) { const pill = el("span", "walready"); pill.appendChild(el("i")); pill.appendChild(el("span", null, W.already)); card.appendChild(pill); }
  card.read = () => {
    const a = amount.value.trim().replace(",", ".").replace(/[^\d.]/g, "");
    const pa = a ? Number(a) : NaN;
    const amountOf = Number.isFinite(pa) && a ? pa : null;
    // A wish left without a price keeps the money it had, so nothing is
    // said to have changed.
    const pc = free && amountOf == null ? draft.pc || null : cur.value || null;
    return { n: name.value.trim(), s: free ? "" : store.value.trim(), pa: amountOf, pc, note: note.value.trim(), i: draft.i, ic: draft.ic || [], picked: !!draft.picked, photo: draft.photo || null,
      b: whole && !free ? brand.value.trim() : undefined, u: whole && !free ? link.value.trim() : undefined,
      // What she typed in the price, as typed: a wish's price is checked only when there is one.
      priceTyped: amount.value.trim() };
  };
  card.hasPhoto = () => !!photo.querySelector("img");
  return card;
}

/// A piece's photo as pixels: the shop's own when it lets a page read it, else
/// the one this very site hands for the piece's link (as the carousel does).
async function readablePhoto(it) {
  const own = it.id ? "/i/" + String(it.id).toLowerCase() + "/photo.jpg" : null;
  const urls = it.picked && it.i ? [it.i] : photoSources(it).filter((u) => !u.startsWith(WORKER + "/photo/")).slice(0, 1).concat(own || []);
  for (const u of urls) {
    try {
      const r = await fetch(u, { mode: "cors", credentials: "omit", referrerPolicy: "no-referrer" });
      const blob = r.ok ? await r.blob() : null;
      if (blob && /^image\//.test(blob.type || "image/")) { const img = await createImageBitmap(blob); if (img.width > 40 && img.height > 40) return img; }
    } catch (e) {}
  }
  return null;
}
/// The crop, in place of the card while she draws it: corners resize the
/// frame, its middle moves it, no ratio is imposed.
function cropInto(card, photo, source, onDone) {
  const box = el("div", "wcrop"), stage = el("div", "wcropstage");
  box.append(el("h3", "wcroptitle", W.crop), el("p", "wsub", W.cropHint), stage);
  const c = document.createElement("canvas");
  const shrink = Math.min(1, 1280 / Math.max(source.width, source.height));
  c.width = Math.max(1, Math.round(source.width * shrink)); c.height = Math.max(1, Math.round(source.height * shrink));
  const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.imageSmoothingQuality = "high"; g.drawImage(source, 0, 0, c.width, c.height);
  stage.appendChild(c); stage.style.aspectRatio = c.width + " / " + c.height; stage.style.setProperty("--ar", String(c.width / c.height));
  // In shares of the photo, so a turned phone keeps her frame.
  let r = { x: 0, y: 0, w: 1, h: 1 };
  const frame = el("div", "wcropframe"), shade = el("div", "wcropshade"), hole = el("i"); shade.appendChild(hole); stage.append(shade, frame);
  const place = () => { for (const n of [frame, hole]) { n.style.left = r.x * 100 + "%"; n.style.top = r.y * 100 + "%"; n.style.width = r.w * 100 + "%"; n.style.height = r.h * 100 + "%"; } };
  const clampTo = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const drag = (node, move) => node.addEventListener("pointerdown", (e) => {
    e.preventDefault(); e.stopPropagation();
    const at = [e.clientX, e.clientY], base = Object.assign({}, r), size = stage.getBoundingClientRect();
    const least = [Math.min(1, 56 / size.width), Math.min(1, 56 / size.height)];
    const go = (m) => { r = move(base, (m.clientX - at[0]) / size.width, (m.clientY - at[1]) / size.height, least); place(); };
    const end = () => { node.removeEventListener("pointermove", go); node.removeEventListener("pointerup", end); node.removeEventListener("pointercancel", end); };
    node.setPointerCapture(e.pointerId);
    node.addEventListener("pointermove", go); node.addEventListener("pointerup", end); node.addEventListener("pointercancel", end);
  });
  drag(frame, (b, dx, dy) => ({ x: clampTo(b.x + dx, 0, 1 - b.w), y: clampTo(b.y + dy, 0, 1 - b.h), w: b.w, h: b.h }));
  for (const [cls, left, top] of [["tl", 1, 1], ["tr", 0, 1], ["bl", 1, 0], ["br", 0, 0]]) {
    const dot = el("span", "wcropdot " + cls); frame.appendChild(dot);
    drag(dot, (b, dx, dy, least) => {
      let x0 = b.x, y0 = b.y, x1 = b.x + b.w, y1 = b.y + b.h;
      if (left) x0 = clampTo(x0 + dx, 0, x1 - least[0]); else x1 = clampTo(x1 + dx, x0 + least[0], 1);
      if (top) y0 = clampTo(y0 + dy, 0, y1 - least[1]); else y1 = clampTo(y1 + dy, y0 + least[1], 1);
      return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    });
  }
  place();
  const panel = $("wSheetPanel"), foot = panel.querySelector(".wfoot"), body = card;
  const leave = () => { box.remove(); body.hidden = false; if (foot) foot.hidden = false; };
  const acts = el("div", "wcropacts");
  acts.append(quietLine(W.cancel, leave, true), bar(W.useCrop, async () => {
    const x = Math.round(r.x * c.width), y = Math.round(r.y * c.height), w = Math.max(1, Math.round(r.w * c.width)), h = Math.max(1, Math.round(r.h * c.height));
    if (w <= 8 || h <= 8) { leave(); return; }
    const out = document.createElement("canvas"); out.width = w; out.height = h; out.getContext("2d").drawImage(c, x, y, w, h, 0, 0, w, h);
    const blob = await new Promise((done) => out.toBlob(done, "image/jpeg", 0.88));
    if (blob) onDone(blob);
    leave();
  }));
  box.appendChild(acts);
  body.hidden = true; if (foot) foot.hidden = true;
  body.insertAdjacentElement("afterend", box);
  panel.scrollTop = 0;
}

/// A picture read from a file, drawn no larger than `max` on its long side,
/// as a JPEG of fair weight.
function downsample(file, max) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.round(img.naturalWidth * scale), h = Math.round(img.naturalHeight * scale);
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      c.getContext("2d").drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      c.toBlob((b) => (b ? resolve(b) : reject(new Error("photo"))), "image/jpeg", 0.86);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("photo")); };
    img.src = url;
  });
}
const blobBase64 = (blob) => new Promise((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(String(r.result).split(",")[1]); r.onerror = reject; r.readAsDataURL(blob); });

/// Instagram is not a shop (SED-829, Agathe 30/11/2026): a post, a reel or a
/// profile is refused at once. Its link redirector leads to a shop and stays.
function isInstagram(u) {
  let h; try { h = new URL(String(u).trim()).hostname.toLowerCase(); } catch (e) { return false; }
  if (h === "l.instagram.com") return false;
  return h === "instagram.com" || h.endsWith(".instagram.com") || h === "instagr.am";
}

/// A price no piece has, as the apps judge it: more than a million dollars'
/// worth, or more than a hundred billion when the rate is unknown.
function looksImpossible(amount, currency) {
  if (!isFinite(amount)) return true;
  const code = String(currency || "").toUpperCase();
  if (code === "USD") return amount > 1e6;
  if (rates && rates[code] > 0) return amount / rates[code] > 1e6;
  return amount > 1e11;
}

// The lists a new piece is filed on: one line of words, a middle dot between.
// "New list" stands first (SED-1015, as in the apps): `born` are the lists
// named in this very sheet, the last first, beside the word.
function listSelector(selected, born, onNamed) {
  const box = el("div", "wlistsel");
  box.appendChild(el("div", "wlabel", W.addToLists));
  const row = el("div", "wchips");
  const all = me.lists.filter((l) => !l.isMain);
  const lists = born.map((id) => all.find((l) => l.id === id)).filter(Boolean).concat(all.filter((l) => !born.includes(l.id)));
  row.appendChild(newListWord(box, onNamed));
  lists.forEach((l) => {
    row.appendChild(el("span", "wdot", "·"));
    const b = el("button", "wchip" + (selected.has(l.id) ? " on" : "")); b.type = "button";
    if (l.isPrivate) b.appendChild(lockIcon());
    b.appendChild(el("span", null, l.name));
    b.addEventListener("click", () => { if (selected.has(l.id)) selected.delete(l.id); else selected.add(l.id); b.classList.toggle("on", selected.has(l.id)); });
    row.appendChild(b);
  });
  box.appendChild(row);
  return box;
}

// The word that becomes a field in the line: Enter, or leaving the field,
// names the list, visible to her circle like any list. A name she already has
// is that list. `host.naming` is the list on its way, so that a piece added
// in the same breath waits for it.
function newListWord(host, onNamed) {
  const word = el("button", "wchip soft wnew", W.newList); word.type = "button";
  word.addEventListener("click", () => {
    const name = textInput("", W.nameIt, { caps: "words" }); name.className = "wname"; name.enterKeyHint = "done"; name.maxLength = 80;
    name.setAttribute("aria-label", W.newList);
    const fit = () => { name.style.width = Math.max(10, name.value.length + 1) + "ch"; };
    let over = false;
    const giveBack = () => { over = true; host.naming = null; const err = host.querySelector(".wnote"); if (err) err.remove(); name.replaceWith(word); };
    const commit = () => {
      if (over) return; over = true;
      const n = name.value.trim();
      if (!n) { giveBack(); return; }
      name.readOnly = true;
      const same = (a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }) === 0;
      const known = me.lists.find((l) => !l.isMain && same(String(l.name || "").trim(), n));
      host.naming = (known ? Promise.resolve(known) : saveList({ name: n, isMain: false, isPrivate: false }))
        .then((l) => onNamed(l, !known))
        .catch((e) => {
          over = false; name.readOnly = false;
          let err = host.querySelector(".wnote");
          if (!err) { err = el("div", "wnote"); host.appendChild(err); }
          err.textContent = String(e && (e.message || e));
          throw e;
        });
      host.naming.catch(() => {});
    };
    name.addEventListener("input", fit); fit();
    name.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); commit(); }
      else if (e.key === "Escape") { e.stopPropagation(); giveBack(); word.focus(); }
    });
    name.addEventListener("blur", commit);
    word.replaceWith(name);
    name.focus({ preventScroll: true });
  });
  return word;
}

// ---------------------------------------------------------------------------
// Add a want.
// ---------------------------------------------------------------------------
function openAddSheet() {
  openSheet((panel) => {
    const head = el("div", "whead");
    head.appendChild(el("h2", "wtitle", W.addTitle));
    const sub = el("p", "wsub", W.addSubtitle);
    head.appendChild(sub);
    panel.appendChild(head);
    const url = textInput("", "https://...", { type: "url", caps: "none" }); url.inputMode = "url"; url.enterKeyHint = "go";
    const linkCap = capsuleField(LINK_ICON, url);
    panel.appendChild(linkCap);
    const shop = textInput("", W.shopPrompt, { caps: "none" }); shop.enterKeyHint = "go";
    const shopCap = capsuleField(SHOP_ICON, shop);
    panel.appendChild(shopCap);
    // The way in with no link at all (SED-1116): she writes the wish
    // herself, a trip, a tattoo. The same quiet capsule as the two above.
    const write = el("button", "wcap wwish"); write.type = "button";
    const writeIcon = el("span", "wcapicon"); writeIcon.innerHTML = PENCIL_ICON;
    write.append(writeIcon, el("span", null, W.writeWish));
    panel.appendChild(write);
    const body = el("div", "wbody"); panel.appendChild(body);
    const foot = el("div", "wfoot"); panel.appendChild(foot);
    let draft = null, card = null, selected = new Set(me.listID && me.lists.some((l) => l.id === me.listID) ? [me.listID] : []), reading = false, writing = false;
    const setState = (node) => { body.innerHTML = ""; if (node) body.appendChild(node); foot.innerHTML = ""; };
    // The lists the piece is filed on, the newly named ones first.
    const listsRow = (wrap) => {
      const born = [];
      const box = { sel: null };
      const renew = () => {
        const n = listSelector(selected, born, (l, isNew) => { if (isNew) born.unshift(l.id); selected.add(l.id); box.sel = renew(); n.replaceWith(box.sel); });
        return n;
      };
      box.sel = renew();
      wrap.appendChild(box.sel);
      return box;
    };
    // The sheet turns into the wish's own card, in one crossfade: the link
    // and the shop go, the subtitle says she writes it herself.
    const startWish = () => {
      if (writing) return;
      writing = true; draft = null;
      const parts = [sub, linkCap, shopCap, write, body, foot];
      const swap = () => {
        sub.textContent = W.writeSubtitle;
        url.value = ""; shop.value = "";
        linkCap.hidden = true; shopCap.hidden = true; write.hidden = true;
        buildWish();
      };
      if (calm.matches) { swap(); focusName(); return; }
      for (const x of parts) x.classList.add("wfading", "out");
      setTimeout(() => {
        swap();
        requestAnimationFrame(() => { for (const x of parts) x.classList.remove("out"); });
        setTimeout(() => { for (const x of parts) x.classList.remove("wfading"); focusName(); }, 170);
      }, 150);
    };
    const focusName = () => { const t = body.querySelector("textarea"); if (t) t.focus({ preventScroll: true }); };
    const buildWish = () => {
      const wish = { n: "", u: "", ic: [], pc: VIEWER || undefined };
      const hint = el("div", "wnote");
      let wcard = null, add = null;
      const sync = () => { if (!wcard || !add) return; const p = wishProblem(wcard.read(), wcard); hint.textContent = p || ""; add.disabled = !!p; };
      wcard = editableCard(wish, { free: true, onChange: sync });
      const wrap = el("div");
      wrap.appendChild(wcard);
      const lists = listsRow(wrap);
      setState(wrap);
      foot.appendChild(hint);
      add = bar(W.addToWishlist, async () => {
        const r = wcard.read(), problem = wishProblem(r, wcard);
        if (problem) { hint.textContent = problem; add.disabled = true; return; }
        add.disabled = true; add.textContent = "…";
        // No link, no shop, no brand: her words, her photo, her price if any.
        const d = Object.assign({}, wish, r, { u: "", s: undefined, b: undefined, i: undefined, ic: [] });
        if (!(typeof d.pa === "number" && d.pa > 0)) { d.pa = undefined; d.pc = undefined; }
        try { if (lists.sel.naming) await lists.sel.naming; await savePiece(d, selected); closeSheet(); }
        catch (e) { add.disabled = false; add.textContent = W.addToWishlist; hint.textContent = String(e && (e.message || e)); }
      });
      foot.appendChild(add);
      sync();
    };
    write.addEventListener("click", startWish);
    // The first web link in what she pasted: the link itself, or the one an
    // app's Copy wrapped in words ("Découvrez … sur Sephora https://…").
    const firstLink = (text) => {
      const t = String(text || "").trim();
      if (/^https?:\/\/[^\s/]+\.[^\s/]+/i.test(t)) return t;
      const m = t.match(/https?:\/\/[^\s<>"']+\.[^\s<>"']+/i);
      return m ? m[0].replace(/[)\].,;:!?]+$/, "") : null;
    };
    const readLink = async () => {
      if (writing) return;
      const t = firstLink(url.value);
      if (!t) { const e = el("div", "werror", W.badLink); setState(e); return; }
      if (url.value.trim() !== t) url.value = t;
      // Instagram is not a shop (SED-829, as in the apps): said at once, nothing read.
      if (isInstagram(t)) { setState(el("div", "werror", W.instagram)); return; }
      if (reading) return; reading = true;
      const r = el("div", "wreading"); r.innerHTML = '<span class="spin"></span>'; r.appendChild(el("span", null, W.reading)); setState(r);
      let read = null;
      try {
        const res = await fetch(API + "/read", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: t, lang: LOCALE }) });
        read = await res.json();
        if (!res.ok || read.error) throw new Error(read.error || res.status);
      } catch (e) { read = null; }
      reading = false;
      // She chose to write a wish meanwhile: the read is dropped.
      if (writing) return;
      // A page the reader cannot open is still a want (the app's blocked
      // shops): she writes the name and the price, and gives her own photo.
      if (!read) read = { url: t, blocked: true, images: [] };
      draft = { n: read.name || "", s: read.store || "", b: read.brand || undefined, pa: typeof read.priceAmount === "number" ? read.priceAmount : undefined, pc: read.priceCurrency || undefined,
                // The shop's own "was" (SED-980), kept only with the very price it belongs to.
                pw: typeof read.priceWas === "number" ? read.priceWas : undefined, pwFor: read.priceAmount,
                u: read.url || t, i: (read.images || [])[0], ic: read.images || [], blocked: !!read.blocked, storefront: !!read.storefront || looksLikeStorefront(read.url || t),
                // The formats the page sells at several prices (SED-1111).
                fm: Array.isArray(read.formats) ? read.formats : [] };
      const already = me.items.some((it) => it.u && urlKey(it.u) === urlKey(draft.u));
      card = editableCard(draft, { already });
      const wrap = el("div");
      if (draft.blocked) wrap.appendChild(el("div", "wnote", W.cantRead));
      wrap.appendChild(card);
      const lists = listsRow(wrap);
      setState(wrap);
      const notes = el("div", "wnote"); foot.appendChild(notes);
      const add = bar(already ? W.addAnyway : W.addToWishlist, async () => {
        const read2 = card.read();
        if (!read2.n) { card.querySelector("textarea").focus(); return; }
        if (draft.storefront) { notes.textContent = W.storefront; return; }
        if (!read2.i && !read2.photo) { notes.textContent = W.noPhoto; return; }
        // No price, no publishing (Agathe, 20/11), as in the apps.
        if (!(read2.pa > 0)) { notes.textContent = W.noPrice; card.querySelector("input[inputmode=decimal]").focus(); return; }
        if (looksImpossible(read2.pa, read2.pc || draft.pc)) { notes.textContent = W.wrongPrice; card.querySelector("input[inputmode=decimal]").focus(); return; }
        add.disabled = true; add.textContent = "…";
        try { if (lists.sel.naming) await lists.sel.naming; await savePiece(Object.assign({}, draft, read2), selected); closeSheet(); }
        catch (e) { add.disabled = false; add.textContent = already ? W.addAnyway : W.addToWishlist; notes.textContent = String(e && (e.message || e)); }
      });
      if (draft.storefront) notes.textContent = W.storefront; else if (!draft.i && !draft.photo) notes.textContent = W.noPhoto; else if (!(draft.pa > 0)) notes.textContent = W.noPrice;
      foot.appendChild(add);
    };
    url.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); readLink(); } });
    url.addEventListener("input", () => { const t = firstLink(url.value); if (t && t.length > 12 && !reading && !draft) readLink(); });
    url.addEventListener("paste", () => setTimeout(() => { if (!draft) readLink(); }, 50));
    shop.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      e.preventDefault();
      let s = shop.value.trim().toLowerCase().replace(/^https?:\/\//, "").split("/")[0].replace(/\s+/g, "");
      if (!s) return;
      if (!s.includes(".")) s += ".com";
      const to = (items) => shopURL(shopHome(s, items), { brand: s.split(".")[0], name: "" });
      // The tab opens on her key, then goes where members save this shop:
      // a few exist only behind www (SED-1120). A second at most.
      const tab = siteOf(s) === s ? window.open("", "_blank") : null;
      if (!tab) { window.open(to([]), "_blank", "noopener"); return; }
      tab.opener = null;
      Promise.race([
        getJSON("/store?host=" + encodeURIComponent(s) + "&limit=12", 1).then((page) => (page && page.items) || []).catch(() => []),
        new Promise((done) => setTimeout(() => done([]), 1000)),
      ]).then((items) => { tab.location.replace(to(items)); });
    });
    setTimeout(() => url.focus({ preventScroll: true }), 50);
  });
}

// ---------------------------------------------------------------------------
// Writing: a piece as the app writes it (CloudKitService.record(from:)).
// ---------------------------------------------------------------------------
/// At the save (SED-1111): the format whose price she keeps becomes the
/// piece's address (Sephora's own page for each size, Shopify's ?variant=),
/// so that every watch reads that format and no other. As the app does.
function settleFormat(d) {
  if (!Array.isArray(d.fm) || typeof d.pa !== "number") return;
  const code = d.pc ? String(d.pc).toUpperCase() : null;
  const places = new Set(d.fm.filter((f) => Math.abs(f.amount - d.pa) < 0.005 && (!f.currency || !code || f.currency === code)).map((f) => f.address));
  if (places.size === 1) d.u = [...places][0];
}

async function savePiece(d, selected) {
  if (DEMO) throw new Error("local");
  settleFormat(d);
  const main = await ensureMainList();
  const listIDs = selected.size ? [...selected] : (main ? [main.id] : []);
  const minIndex = me.items.reduce((m, it) => Math.min(m, it.si), 0);
  const id = crypto.randomUUID().toUpperCase();
  if (viaBridge()) {
    // The bridge writes the piece as the app does, her handle and its
    // visibility included (a public piece is flagged a moment later, as here).
    const body = { name: d.n.slice(0, 300), urlString: d.u || "", addedAt: Date.now(), sortIndex: minIndex - 1, imageURLString: d.i || null, priceText: null };
    if (d.s) body.store = d.s;
    if (d.b) body.brand = d.b;
    if (typeof d.pa === "number" && d.pc) { body.priceAmount = d.pa; body.priceCurrency = d.pc; body.priceText = money(d.pa, d.pc); }
    if (typeof d.pw === "number" && d.pa === d.pwFor && d.pc) body.priceWas = d.pw;
    if (listIDs.length) body.listIDs = listIDs;
    if (d.note) body.personalNote = d.note;
    if (d.ic && d.ic.length) body.imageCandidateURLs = d.ic.slice(0, 20);
    if (d.rf) body.rewantedFrom = d.rf;
    if (d.photo) { body.imageJpegBase64 = await blobBase64(d.photo); body.imageURLString = null; }
    const saved = await Bridge().saveItem(id, body);
    if (d.photo && !saved.ia) { saved.op = 1; saved.ia = URL.createObjectURL(d.photo); }
    me.items.unshift(saved);
    paint();
    return saved;
  }
  const fields = {
    name: f(d.n.slice(0, 300), "STRING"),
    urlString: f(d.u || "", "STRING"),
    addedAt: f(Date.now(), "TIMESTAMP"),
    sortIndex: f(minIndex - 1, "DOUBLE"),
    ownerID: f(me.id, "STRING"),
    imageURLString: f(d.i || null, "STRING"),
  };
  if (d.s) fields.store = f(d.s, "STRING");
  if (d.b) fields.brand = f(d.b, "STRING");
  if (typeof d.pa === "number" && d.pc) { fields.priceAmount = f(d.pa, "DOUBLE"); fields.priceCurrency = f(d.pc, "STRING"); fields.priceText = f(money(d.pa, d.pc), "STRING"); }
  else fields.priceText = f(null, "STRING");
  if (typeof d.pw === "number" && d.pa === d.pwFor && d.pc) fields.priceWas = f(d.pw, "DOUBLE");
  if (listIDs.length) fields.listIDs = f(listIDs, "STRING_LIST");
  if (d.note) fields.personalNote = f(d.note, "STRING");
  if (d.ic && d.ic.length) fields.imageCandidateURLs = f(d.ic.slice(0, 20), "STRING_LIST");
  if (me.profile && me.profile.h) fields.ownerHandle = f(me.profile.h, "STRING");
  if (d.rf) fields.rewantedFrom = f(d.rf, "STRING");
  if (d.photo) { fields.imageAsset = { value: d.photo }; fields.ownPhoto = f(1, "INT64"); fields.imageURLString = f(null, "STRING"); }
  const res = await db().saveRecords([{ recordType: "Item", recordName: id, fields }]);
  if (res.hasErrors) throw new Error(res.errors.map((e) => e.ckErrorCode + " " + (e.reason || "")).join(", "));
  const saved = itemFromRecord(res.records[0]);
  if (d.photo && !saved.ia) { saved.op = 1; saved.ia = URL.createObjectURL(d.photo); }
  me.items.unshift(saved);
  paint();
  // Public a moment later, as the app does: the push for a friend's new want
  // rings once the piece is whole.
  const visible = listIDs.some((lid) => { const l = me.lists.find((x) => x.id === lid); return l && !l.isPrivate; });
  if (visible) setTimeout(async () => {
    try {
      const r2 = await db().saveRecords([{ recordType: "Item", recordName: id, recordChangeTag: saved._tag, fields: { isPublic: f(1, "INT64") } }]);
      if (!r2.hasErrors) saved._tag = r2.records[0].recordChangeTag;
    } catch (e) {}
  }, 1500);
  return saved;
}

/// Her copy of someone else's piece (ProductDetailView.repostFromCard): a
/// new piece of hers, the origin kept, on the lists she chose or the main one.
async function saveCopy(from, selected) {
  const srcs = photoSources(from);
  const d = { n: from.n || "", s: from.s || "", b: from.b || undefined, pa: typeof from.pa === "number" ? from.pa : undefined, pc: from.pc || undefined,
              u: from.u || "", i: srcs[0] || null, ic: (from.ic || []).slice(0, 20), rf: from.rf || from.o || undefined };
  return savePiece(d, selected || new Set());
}

async function ensureMainList() {
  let main = me.lists.find((l) => l.isMain && l.creatorID === me.id);
  if (main || DEMO) return main || null;
  // Only when her lists were read and none is the main one: lists still on
  // their way, or a read that failed, are not "she has none" (the app's
  // SED-828: a second Main Wishlist).
  if (!me.loaded || me.error || me.fromSnapshot) throw new Error(W.onTheirWay);
  main = await saveList({ name: "Main Wishlist", isMain: true, isPrivate: false });
  return main;
}

/// A list as it stands now, wherever it was last changed: this page may have
/// been open since the morning, and a write says the whole list again. What
/// this page wrote seconds ago is not asked of a base that may still lag.
const listSaidAt = new Map();
async function freshList(l) {
  const held = me.lists.find((x) => x.id === l.id) || l;
  if (Date.now() - (listSaidAt.get(l.id) || 0) < 20000) return held;
  let now = null;
  if (viaBridge()) now = (await Bridge().lists()).find((x) => String(x.id).toUpperCase() === String(l.id).toUpperCase()) || null;
  else {
    const res = await db().fetchRecords([{ recordName: held.recordName }]), r = res.records && res.records[0];
    if (r && r.fields) now = listFromRecord(r);
  }
  if (!now) throw new Error(W.didNotGo + ". " + W.checkConn);
  return Object.assign(held, now);
}

async function saveList(d, existing) {
  const id = existing ? existing.id : crypto.randomUUID().toUpperCase();
  const fields = {
    listUUID: f(id, "STRING"), name: f(d.name, "STRING"), ownerID: f(me.id, "STRING"),
    isMain: f(d.isMain ? 1 : 0, "INT64"), isPrivate: f(d.isPrivate ? 1 : 0, "INT64"),
    // Written only on a private list, cleared otherwise (record(from: WishList)).
    friendsOnly: f(d.isPrivate && d.friendsOnly ? 1 : null, "INT64"),
    createdAt: f(existing ? existing.createdAt : Date.now(), "TIMESTAMP"),
  };
  // Said only by who changes them: an older sheet's rename leaves them be.
  const occasion = d.occasion !== undefined ? d.occasion || null : existing ? existing.occasion || null : null;
  const eventDate = !occasion ? null : d.eventDate !== undefined ? d.eventDate || null : existing ? existing.eventDate || null : null;
  const memberIDs = d.memberIDs || (existing ? existing.memberIDs : []), memberSince = d.memberSince || (existing ? existing.memberSince : []) || [];
  if (d.occasion !== undefined || !existing) { fields.occasion = f(occasion, "STRING"); fields.eventDate = f(eventDate, "TIMESTAMP"); }
  if (d.memberIDs || !existing) { fields.memberIDs = f(memberIDs.length ? memberIDs : null, "STRING_LIST"); fields.memberSince = f(memberSince.length ? memberSince.slice().sort() : null, "STRING_LIST"); }
  const opens = existing && !!existing.isPrivate !== !!d.isPrivate;
  let l;
  if (viaBridge()) {
    // The bridge writes the whole list: what this sheet does not touch
    // travels as it was (members, their dates, the occasion and its day).
    const since = {};
    for (const e of memberSince) { const i = String(e).indexOf("|"); if (i > 0) since[String(e).slice(0, i)] = Number(String(e).slice(i + 1)) * 1000; }
    l = await Bridge().saveList(id, { name: d.name, isMain: !!d.isMain, isPrivate: !!d.isPrivate, friendsOnly: !!(d.isPrivate && d.friendsOnly),
      createdAt: existing ? existing.createdAt : Date.now(), memberIDs, memberSince: since, occasion, eventDate });
    // The bridge re-stamps her wants on a list that opened or closed (putList).
  } else {
    if (!existing) for (const k of Object.keys(fields)) if (fields[k].value === null) delete fields[k];
    const rec = { recordType: "List", recordName: existing ? existing.recordName : `list-${me.id}-${id}`, fields };
    if (existing) rec.recordChangeTag = existing._tag;
    const res = await db().saveRecords([rec]);
    if (res.hasErrors) throw new Error(res.errors.map((e) => e.ckErrorCode + " " + (e.reason || "")).join(", "));
    // What was not said again stands as it was, whatever the answer carries.
    l = Object.assign(listFromRecord(res.records[0]), { memberIDs, memberSince, occasion, eventDate });
  }
  listSaidAt.set(l.id, Date.now());
  const i = me.lists.findIndex((x) => x.id === l.id);
  if (i >= 0) me.lists[i] = Object.assign(me.lists[i], l); else me.lists.push(l);
  // A list that opened or closed re-stamps every want of hers it holds, as
  // WishlistStore.setListVisibility does: the public flag rides on each item.
  if (opens && !viaBridge()) await restampPieces(l.id);
  paint();
  return l;
}

/// Her wants on one list, each told again whether one of its lists shows on
/// her profile, written only where the answer changed (isPubliclyListed).
async function restampPieces(listID) {
  const shows = (x) => (x.l || []).some((id) => { const y = me.lists.find((z) => z.id === id); return y && !y.isPrivate; });
  const due = me.items.filter((x) => x.o === me.id && (x.l || []).includes(listID));
  for (let i = 0; i < due.length; i += 50) {
    const recs = due.slice(i, i + 50).map((x) => ({ recordType: "Item", recordName: x.id, recordChangeTag: x._tag, fields: { isPublic: f(shows(x) ? 1 : null, "INT64") } }));
    const r = await db().saveRecords(recs);
    for (const rec of r.records || []) { const x = me.items.find((y) => y.id === rec.recordName); if (x && rec.recordChangeTag) x._tag = rec.recordChangeTag; }
  }
}

async function updatePiece(it, read) {
  const fields = {
    name: f(read.n.slice(0, 300), "STRING"),
    imageURLString: f(read.photo ? null : read.i || null, "STRING"),
  };
  // Her own picture, chosen or cut here, goes with the piece (its shop photo
  // no longer describes it).
  if (read.photo && !viaBridge()) { fields.imageAsset = { value: read.photo }; fields.ownPhoto = f(1, "INT64"); }
  // Shop, brand and link as she left them; an emptied one keeps its word, as
  // on the iPhone.
  if (read.s && read.s !== (it.s || "")) fields.store = f(read.s, "STRING");
  if (read.b && read.b !== (it.b || "")) fields.brand = f(read.b, "STRING");
  if (read.u && read.u !== (it.u || "")) fields.urlString = f(read.u, "STRING");
  // The price only when she changed it: "the shop's own wording is kept"
  // (HomeView), so a price kept as words, or an amount without a currency,
  // survives a rename.
  const hadAmount = typeof it.pa === "number" ? it.pa : null;
  if (read.pa !== hadAmount || (read.pc || null) !== (it.pc || null)) {
    // Her own price: the shop's "was" no longer describes it (SED-980).
    if (typeof it.pw === "number") fields.priceWas = f(null, "DOUBLE");
    if (typeof read.pa === "number") {
      fields.priceAmount = f(read.pa, "DOUBLE"); fields.priceCurrency = f(read.pc || null, "STRING");
      fields.priceText = f(read.pc ? money(read.pa, read.pc) : String(read.pa), "STRING");
    } else { fields.priceAmount = f(null, "DOUBLE"); fields.priceCurrency = f(null, "STRING"); fields.priceText = f(null, "STRING"); }
  }
  // A shop photo chosen over her own: the piece stops claiming an own photo.
  if (it.op === 1 && read.picked && !read.photo) fields.ownPhoto = f(0, "INT64");
  if (read.note) fields.personalNote = f(read.note, "STRING"); else if (it.note) fields.personalNote = f(null, "STRING");
  let fresh;
  if (viaBridge()) {
    // The same fields, as the bridge takes them (a price is cleared only when
    // she cleared it by hand, as on iPhone).
    const changes = {};
    for (const k of Object.keys(fields)) changes[k] = fields[k].value;
    if ("priceAmount" in changes && changes.priceAmount === null) changes.priceEditedByHand = true;
    if ("personalNote" in changes && changes.personalNote === null) changes.personalNote = "";
    if (read.photo) changes.imageJpegBase64 = await blobBase64(read.photo);
    fresh = await Bridge().saveItem(it.id, bridgeBody(it, changes));
  } else {
    const res = await db().saveRecords([{ recordType: "Item", recordName: it.id, recordChangeTag: it._tag, fields }]);
    if (res.hasErrors) throw new Error(res.errors.map((e) => e.ckErrorCode + " " + (e.reason || "")).join(", "));
    fresh = itemFromRecord(res.records[0]);
  }
  // A picture that came or went: what the piece was is not kept beside it.
  if (read.photo || read.picked) { delete it.op; delete it.ia; it.i = undefined; }
  Object.assign(it, fresh);
  if (read.photo && !it.ia) { it.op = 1; it.ia = URL.createObjectURL(read.photo); }
  paint();
  return it;
}

/// Her star (SED-1003, WishlistStore.setMostWanted): her own pieces only.
async function setMostWanted(it, on) {
  if (!me.id || it.o !== me.id || !!it.mw === !!on) return it;
  const was = it.mw;
  it.mw = on ? 1 : undefined;
  paint();
  try {
    let fresh;
    if (viaBridge()) fresh = await Bridge().saveItem(it.id, bridgeBody(it, { mostWanted: !!on }));
    else {
      const res = await db().saveRecords([{ recordType: "Item", recordName: it.id, recordChangeTag: it._tag, fields: { mostWanted: f(on ? 1 : 0, "INT64") } }]);
      if (res.hasErrors) throw new Error(res.errors.map((e) => e.ckErrorCode + " " + (e.reason || "")).join(", "));
      fresh = itemFromRecord(res.records[0]);
    }
    Object.assign(it, fresh, { mw: on ? 1 : undefined });
  } catch (e) { it.mw = was; paint(); throw e; }
  return it;
}

async function deletePiece(it) {
  if (viaBridge()) {
    // The bridge takes her want back with it, as WishlistStore.delete does.
    await Bridge().deleteItem(it.id);
    me.items = me.items.filter((x) => x.id !== it.id);
    paint();
    return;
  }
  const res = await db().deleteRecords([{ recordName: it.id, recordChangeTag: it._tag }]);
  if (res.hasErrors) throw new Error(res.errors.map((e) => e.ckErrorCode + " " + (e.reason || "")).join(", "));
  me.items = me.items.filter((x) => x.id !== it.id);
  paint();
  // "A deleted copy takes its want back with it, wherever it counted"
  // (WishlistStore.delete); on her own original there is no mark to take.
  if (it.u && window.Friends && window.Friends.removeRewant) { try { await window.Friends.removeRewant(it); } catch (e) {} }
}

// ---------------------------------------------------------------------------
// Who keeps a list with her (WishlistStore.addMember, removeMember,
// memberAccepted, leaveList): the creator alone writes the members; each
// member's yes or leave is her own record.
// ---------------------------------------------------------------------------
const sinceOf = (l, member) => {
  for (const e of l.memberSince || []) { const i = String(e).indexOf("|"); if (i > 0 && String(e).slice(0, i) === member) return Number(String(e).slice(i + 1)) * 1000 || 0; }
  return 0;
};
const isShared = (l) => l.creatorID !== me.id;
const asItStands = (l) => ({ name: l.name, isMain: l.isMain, isPrivate: l.isPrivate, friendsOnly: l.friendsOnly });
const inviteName = (l, member) => `listinvite-${l.id}-${member}`;
const saidYes = new Map();   // LISTUUID -> Map(member -> when)
const hasAccepted = (l, member) => {
  const since = sinceOf(l, member);
  return since < ACCEPTANCE_BIRTH || ((saidYes.get(l.id) || new Map()).get(member) || 0) >= since;
};
/// The note that rings on her phone: "Agathe wants to share Christmas 2026 with you."
async function writeInvite(l, member) {
  const creatorName = (me.profile && me.profile.n) || "A member";
  if (viaBridge()) { await Bridge().inviteToList(l.id, member, l.name, creatorName); return; }
  const res = await db().saveRecords([{ recordType: "ListMembership", recordName: inviteName(l, member), fields: {
    listUUID: f(l.id, "STRING"), memberID: f(member, "STRING"), state: f("invited", "STRING"), at: f(Date.now(), "TIMESTAMP"), listName: f(l.name, "STRING"), creatorName: f(creatorName, "STRING") } }], { operationType: "forceUpdate" });
  if (res.hasErrors) throw new Error(res.errors[0].ckErrorCode);
}
async function dropInvite(l, member) {
  try { if (viaBridge()) await Bridge().uninviteFromList(l.id, member); else await db().deleteRecords([{ recordName: inviteName(l, member) }]); } catch (e) {}
}
async function addMember(l, member) {
  l = await freshList(l);
  if (isShared(l) || member === me.id || l.memberIDs.includes(member)) return l;
  const saved = await saveList(Object.assign(asItStands(l), { memberIDs: l.memberIDs.concat([member]),
    memberSince: (l.memberSince || []).filter((e) => !String(e).startsWith(member + "|")).concat([member + "|" + Math.floor(Date.now() / 1000)]) }), l);
  await writeInvite(l, member).catch((e) => console.log("invitation note", e));
  return saved;
}
async function removeMember(l, member) {
  l = await freshList(l);
  if (isShared(l) || !l.memberIDs.includes(member)) return l;
  const saved = await saveList(Object.assign(asItStands(l), { memberIDs: l.memberIDs.filter((x) => x !== member), memberSince: (l.memberSince || []).filter((e) => !String(e).startsWith(member + "|")) }), l);
  await dropInvite(l, member);
  return saved;
}
/// Who said yes, who walked out: read by the creator, the only writer of the
/// members, so that a leave becomes true for everyone.
async function readMemberWords(l) {
  const read = async (state) => viaBridge() ? Bridge().listMemberships(l.id, state)
    : (await queryAll({ recordType: "ListMembership", filterBy: [{ fieldName: "listUUID", comparator: "EQUALS", fieldValue: { value: l.id } }, { fieldName: "state", comparator: "EQUALS", fieldValue: { value: state } }] },
      { resultsLimit: 200, desiredKeys: ["memberID", "at"] })).map((r) => ({ memberID: v(r, "memberID"), at: v(r, "at") || 0 }));
  const [yes, left] = await Promise.all([read("accepted"), read("left")]);
  const words = new Map(); for (const y of yes) words.set(y.memberID, Math.max(words.get(y.memberID) || 0, y.at || 0));
  saidYes.set(l.id, words);
  const gone = (list) => left.filter((x) => list.memberIDs.includes(x.memberID) && (x.at || 0) >= sinceOf(list, x.memberID));
  // Judged again on the list as it stands: she may have been invited back since.
  if (gone(l).length) for (const out of gone(await freshList(l))) await removeMember(l, out.memberID);
}
/// She walks out of a list someone shared with her: nothing is deleted for
/// the others, her own pieces come back to her main list.
async function leaveList(l) {
  const main = me.lists.find((x) => x.isMain && x.creatorID === me.id);
  for (const x of me.items.filter((y) => y.o === me.id && (y.l || []).includes(l.id))) {
    let ids = (x.l || []).filter((id) => id !== l.id);
    if (!ids.length && main) ids = [main.id];
    if (viaBridge()) { const fresh = await Bridge().saveItem(x.id, bridgeBody(x, { listIDs: ids })); x.l = fresh.l; }
    else {
      const open = ids.some((id) => { const y = me.lists.find((z) => z.id === id); return y && !y.isPrivate; });
      const r1 = await db().saveRecords([{ recordType: "Item", recordName: x.id, recordChangeTag: x._tag, fields: { listIDs: f(ids, "STRING_LIST"), isPublic: f(open ? 1 : 0, "INT64") } }]);
      if (r1.hasErrors) throw new Error(r1.errors.map((e) => e.ckErrorCode).join(", "));
      x._tag = r1.records[0].recordChangeTag; x.l = ids;
    }
  }
  await sayToList(l, "left");
  me.lists = me.lists.filter((x) => x.id !== l.id); delete me.extras[l.id];
  if (me.listID === l.id) me.listID = null;
  paint();
}

/// Her people first, then everyone else the server knows, six at most
/// (MemberPicker). `out()` says who is never offered; with `onGuest` an
/// address comes in too (the Secret Santa).
let followed = { me: "", people: null };
async function followedPeople() {
  if (followed.me === me.id && followed.people) return followed.people;
  let people = [];
  if (viaBridge()) people = (await Bridge().followLists()).following;
  else {
    const rows = await queryAll({ recordType: "Follow", filterBy: [{ fieldName: "followerID", comparator: "EQUALS", fieldValue: { value: me.id } }, { fieldName: "status", comparator: "EQUALS", fieldValue: { value: "accepted" } }] }, { resultsLimit: 200, desiredKeys: ["followedID"] });
    people = await peopleOf([...new Set(rows.map((r) => v(r, "followedID")).filter(Boolean))]);
  }
  people = people.filter((p) => p.o && p.o !== me.id && p.h !== "wtd-you").sort((a, b) => (a.n || a.h).localeCompare(b.n || b.h, LOCALE, { sensitivity: "base" }));
  followed = { me: me.id, people };
  return people;
}
async function peopleOf(ids) {
  const out = [];
  for (let i = 0; i < ids.length; i += 100) out.push(...((await getJSON("/people?owners=" + ids.slice(i, i + 100).join(","))).people || []));
  return out;
}
const foldWord = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const isEmail = (t) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(t || "").trim());
function memberPicker({ out, onPick, onGuest, prompt }) {
  const box = el("div", "wmpick"), q = textInput("", prompt || W.pickPrompt, { caps: "none" }), rows = el("div", "wpickrows");
  q.enterKeyHint = "done"; q.setAttribute("aria-label", prompt || W.pickPrompt);
  box.append(q, rows);
  let circle = [], found = [], looking = false, seq = 0, timer = null;
  const typed = () => foldWord(q.value.trim()).replace(/^@/, "");
  const fits = (p, t) => { const h = foldWord(p.h); return h.startsWith(t) || h.replace(/^wtd-/, "").startsWith(t) || foldWord(p.n).split(/[^\p{L}\p{N}]+/u).some((w) => w && w.startsWith(t)); };
  const offered = () => {
    const t = typed(), shut = new Set(out()), mine = circle.filter((p) => !shut.has(p.o) && (!t || fits(p, t)));
    if (!t) return mine.slice(0, 6);
    const known = new Set(mine.map((p) => p.o));
    return mine.concat(found.filter((p) => !shut.has(p.o) && !known.has(p.o) && fits(p, t))).slice(0, 6);
  };
  const pick = (p) => { q.value = ""; found = []; onPick(p); draw(); q.focus({ preventScroll: true }); };
  const guest = () => { const mail = q.value.trim().toLowerCase(); q.value = ""; found = []; onGuest(mail); draw(); q.focus({ preventScroll: true }); };
  const draw = () => {
    rows.innerHTML = "";
    const all = offered();
    for (const p of all) {
      const b = el("button", "wpickrow"); b.type = "button";
      const who = el("span", "who"); who.append(el("b", null, p.n || p.h), el("i", null, "@" + p.h));
      b.append(avatarNode(p, 30), who, el("u", null, W.add));
      b.addEventListener("click", () => pick(p)); rows.appendChild(b);
    }
    if (all.length || !typed() || looking) return;
    if (onGuest && isEmail(q.value)) rows.appendChild(quietLine(W.santaAddEmail(q.value.trim().toLowerCase()), guest));
    else rows.appendChild(el("p", "wsmall", onGuest ? W.santaNoMember : W.noMember));
  };
  q.addEventListener("input", () => {
    clearTimeout(timer); const t = typed(), s = ++seq;
    looking = t.length >= 2 && !isEmail(q.value); if (!looking) found = [];
    draw();
    if (looking) timer = setTimeout(async () => {
      let hits = []; try { hits = (await getJSON("/people?q=" + encodeURIComponent(t) + "&limit=8")).people || []; } catch (e) {}
      if (s !== seq) return;
      found = hits.filter((p) => p.o !== me.id); looking = false; draw();
    }, 280);
  });
  q.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return; e.preventDefault();
    const first = offered()[0];
    if (first && typed()) pick(first); else if (onGuest && isEmail(q.value)) guest();
  });
  followedPeople().then((all) => { circle = all; if (box.isConnected) draw(); }).catch(() => {});
  draw();
  box.redraw = draw; box.focusIn = () => q.focus({ preventScroll: true });
  return box;
}

/// The one line under a list's name, in the app's own voice (WishList.occasionLine).
function occasionLine(l) {
  const o = l && l.occasion; if (!o) return "";
  const d = l.eventDate ? new Date(l.eventDate) : null, say = (how) => new Intl.DateTimeFormat(LOCALE, how).format(d);
  const month = () => say({ month: "long", year: "numeric" }), day = () => say({ day: "numeric", month: "long", year: "numeric" });
  if (o === "baby") return d ? W.babyDue(month()) : W.babyOn;
  if (o === "wedding") return d ? W.weddingDay(day()) : W.weddingOn;
  if (o === "home") return d ? W.homeDay(month()) : W.homeOn;
  return d ? `${o}, ${day()}.` : `${o}.`;
}
/// A day she picks, in the browser's own calendar.
const dayOf = (ms) => { const d = new Date(ms); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
function dayField(ms, onChange, min) {
  const i = el("input", "wday"); i.type = "date"; i.value = dayOf(ms); if (min) i.min = dayOf(min);
  i.addEventListener("change", () => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(i.value); if (m) onChange(new Date(+m[1], +m[2] - 1, +m[3], 12).getTime()); else i.value = dayOf(ms); });
  return i;
}
/// The occasion a list is kept for (OccasionPicker); `kept` takes her choice.
const OCCASIONS = () => [["baby", W.ocBaby], ["wedding", W.ocWedding], ["home", W.ocHome]];
function occasionPicker(kept) {
  const box = el("div", "wocc");
  let own = !!kept.occasion && !OCCASIONS().some(([id]) => id === kept.occasion);
  const draw = (focus) => {
    box.innerHTML = ""; box.appendChild(el("div", "wsmall", W.forOccasion));
    const row = el("div", "wchips wrap");
    const word = (label, on, act) => { if (row.childElementCount) row.appendChild(el("span", "wdot", "·")); const b = el("button", "wchip" + (on ? " on" : ""), label); b.type = "button"; b.setAttribute("aria-pressed", String(on)); b.addEventListener("click", act); row.appendChild(b); };
    for (const [id, label] of OCCASIONS()) word(label, !own && kept.occasion === id, () => { own = false; kept.occasion = kept.occasion === id ? null : id; draw(); });
    word(W.ocElse, own, () => { own = !own; kept.occasion = null; draw(own); });
    box.appendChild(row);
    const line = el("p", "wocline"), after = el("div");
    const tail = () => {
      line.textContent = occasionLine(kept); line.hidden = !line.textContent; after.innerHTML = "";
      if (!kept.occasion) return;
      if (kept.eventDate == null) after.appendChild(quietLine(W.addDate, () => { kept.eventDate = new Date().setHours(12, 0, 0, 0); tail(); }));
      else after.appendChild(dayField(kept.eventDate, (ms) => { kept.eventDate = ms; line.textContent = occasionLine(kept); }));
    };
    if (own) {
      const i = textInput(kept.occasion || "", W.nameIt, { caps: "sentences" }); i.className = "wocown"; i.maxLength = 200; i.setAttribute("aria-label", W.ocElse);
      let dated = !!kept.occasion;
      i.addEventListener("input", () => { kept.occasion = i.value.trim() || null; line.textContent = occasionLine(kept); line.hidden = !line.textContent; if (!!kept.occasion !== dated) { dated = !!kept.occasion; tail(); } });
      box.appendChild(i); if (focus) setTimeout(() => i.focus({ preventScroll: true }), 30);
    }
    box.append(line, after); tail();
  };
  draw();
  return box;
}

// ---------------------------------------------------------------------------
// A list: new, or the one under the active tab.
// ---------------------------------------------------------------------------
function openListSheet(existing, onCreated) {
  openSheet((panel) => {
    const live = () => (existing && me.lists.find((x) => x.id === existing.id)) || existing;
    const shared = !!existing && isShared(existing), mine = !existing || (!shared && !existing.isMain);
    const head = el("div", "whead left");
    if (!existing || !mine) head.appendChild(el("h2", "wtitle", existing ? existing.name : W.newListTitle));
    panel.appendChild(head);
    const name = textInput(existing ? existing.name : "", W.nameIt, { caps: "words" }); name.className = "wbig"; name.maxLength = 80;
    const foot = el("div", "wfoot"), err = el("div", "wnote");
    if (mine) panel.appendChild(name);
    if (existing) panel.appendChild(el("p", "wsub wcount", W.wantsN(me.items.filter((x) => (x.l || []).includes(existing.id)).length + (me.extras[existing.id] || []).length)));

    // Who sees it: Everyone, Friends, Only me (the app's VisibilityChoice).
    // A list shared with her is its creator's: nothing of it changes here.
    let vis = !existing || !existing.isPrivate ? "everyone" : existing.friendsOnly ? "friends" : "onlyMe";
    const picked = [];   // a new list's members, before it exists
    const kept = () => (existing ? live().memberIDs.length : picked.length) > 0;
    const seen = el("section", "wlsec"), says = el("p", "wsmall"), visRow = el("div", "wvis");
    const sayVis = () => {
      says.textContent = existing ? (vis === "everyone" ? W.seesPublic : vis === "friends" ? W.seesFriends : kept() ? W.seesMembers : W.seesYou)
        : vis === "everyone" ? W.visible : vis === "friends" ? W.seesFriends : kept() ? W.privateMembers : W.privateOnlyYou;
      says.classList.toggle("cobalt", vis !== "everyone");
    };
    for (const [key, word] of [["everyone", W.visEveryone], ["friends", W.visFriends], ["onlyMe", W.visOnlyMe]]) {
      const b = el("button", key === vis ? "on" : "", word); b.type = "button";
      b.addEventListener("click", () => { vis = key; for (const x of visRow.children) x.classList.toggle("on", x === b); sayVis(); });
      visRow.appendChild(b);
    }
    if (existing) seen.appendChild(el("div", "wsmall", W.whoSees));
    if (existing) seen.append(says, ...(mine ? [visRow] : [])); else seen.append(visRow, says);
    sayVis(); panel.appendChild(seen);

    // The occasion it is kept for: a line that opens the words.
    const occ = { occasion: existing ? existing.occasion || null : null, eventDate: existing ? existing.eventDate || null : null };
    const first = { name: existing ? existing.name : "", vis, occasion: occ.occasion, eventDate: occ.eventDate };
    if (mine) {
      const sec = el("section", "wlsec");
      const open = () => sec.replaceChildren(occasionPicker(occ));
      if (occ.occasion) open(); else sec.appendChild(quietLine(W.forOccasion, open));
      panel.appendChild(sec);
    }

    // Who keeps it.
    const keep = el("section", "wlsec"); panel.appendChild(keep);
    const names = {}; let opened = false, busy = false;
    const turn = (fn) => async () => { if (busy) return; busy = true; err.textContent = ""; try { await fn(); } catch (e) { err.textContent = W.didNotGo + ". " + W.checkConn; console.log("members", e); } busy = false; if (keep.isConnected) { drawKeep(); sayVis(); } };
    const memberRow = (id, name2, extra, onRemove) => {
      const r = el("div", "wmember"); r.appendChild(el("span", null, name2)); if (extra) r.appendChild(el("i", null, extra));
      if (onRemove) r.appendChild(quietLine(W.remove, onRemove, true));
      return r;
    };
    let picker = null;
    const drawKeep = () => {
      keep.innerHTML = "";
      const label = () => keep.appendChild(el("div", "wsmall", W.whoKeeps));
      const l = live();
      if (existing && existing.isMain) { label(); keep.appendChild(el("p", "wsmall", W.yoursAlone)); return; }
      if (shared) {
        label(); keep.appendChild(el("p", "wsmall", W.sharedBy(names[l.creatorID] || W.someMember)));
        for (const id of l.memberIDs) keep.appendChild(memberRow(id, names[id] || "…", id === me.id ? W.you : ""));
        keep.appendChild(quietLine(W.leaveList, () => alertBox(W.leaveAsk(l.name), W.leaveBody, W.leave, async () => { await leaveList(live()); closeSheet(); }), true));
        return;
      }
      const people = existing ? l.memberIDs : picked.map((p) => p.o);
      if (!people.length && !opened) {
        if (existing) { label(); keep.appendChild(el("p", "wsmall", W.yoursAlone)); }
        keep.appendChild(quietLine(W.collaborative, () => { opened = true; drawKeep(); picker.focusIn(); }));
        return;
      }
      label(); if (existing) keep.appendChild(el("p", "wsmall", people.length ? W.keptWith : W.yoursAlone));
      if (existing) for (const id of people) keep.appendChild(memberRow(id, names[id] || "…", hasAccepted(l, id) ? "" : W.invited, turn(() => removeMember(live(), id))));
      else for (const p of picked) keep.appendChild(memberRow(p.o, p.n || p.h, "", () => { picked.splice(picked.indexOf(p), 1); drawKeep(); sayVis(); }));
      if (!picker) picker = memberPicker({ out: () => [me.id].concat(existing ? live().memberIDs : picked.map((p) => p.o)),
        onPick: (p) => { names[p.o] = p.n || p.h; if (existing) turn(() => addMember(live(), p.o))(); else { picked.push(p); drawKeep(); sayVis(); } } });
      keep.append(picker, el("p", "wsmall", W.noReservations)); picker.redraw();
    };
    drawKeep();
    if (existing && !DEMO) {
      const l = live(), ids = [...new Set(l.memberIDs.concat([l.creatorID]))].filter(Boolean);
      if (l.memberIDs.length) peopleOf(ids).then((all) => { for (const p of all) names[p.o] = p.n || p.h; if (keep.isConnected && !busy) drawKeep(); }).catch(() => {});
      if (l.memberIDs.length && !shared) readMemberWords(l).then(() => { if (keep.isConnected && !busy) drawKeep(); }).catch(() => {});
    }

    panel.appendChild(foot); foot.appendChild(err);
    const go = bar(existing ? W.save : W.create, async () => {
      const n = name.value.trim(); if (!n) { name.focus(); return; }
      if (busy) return; busy = true; go.disabled = true;
      try {
        const d = { name: n, isMain: !!(existing && existing.isMain), isPrivate: vis !== "everyone", friendsOnly: vis === "friends" };
        const now = existing ? await freshList(existing) : null;
        // Only what she changed here: the rest stands as it is today.
        if (now) { if (n === first.name) d.name = now.name; if (vis === first.vis) { d.isPrivate = now.isPrivate; d.friendsOnly = now.friendsOnly; } }
        if (!now || occ.occasion !== first.occasion || occ.eventDate !== first.eventDate) { d.occasion = occ.occasion; d.eventDate = occ.occasion ? occ.eventDate : null; }
        if (picked.length) { const at = Math.floor(Date.now() / 1000); d.memberIDs = picked.map((p) => p.o); d.memberSince = picked.map((p) => p.o + "|" + at); }
        const l = await saveList(d, now);
        if (!existing) for (const p of picked) writeInvite(l, p.o).catch((e) => console.log("invitation note", e));
        if (!existing && onCreated) onCreated(l);
        if (!existing && !onCreated) { me.listID = l.id; me.shelf = false; paint(); }
        closeSheet();
      } catch (e) { busy = false; go.disabled = false; err.textContent = String(e && (e.message || e)); }
    });
    if (mine) foot.appendChild(go);
    // Her order without the slide (SED-1117); a shared list too: its place among her tabs is hers.
    if (existing && !existing.isMain && (me.lists.find((x) => !x.isMain) || {}).id !== existing.id) foot.appendChild(quietLine(W.moveToFront, () => { closeSheet(); placeList(existing.id, 0); }, true));
    if (existing && mine) {
      // One question, two ways to say yes (HomeView's alert): only wants
      // living exclusively on this list go with it (Agathe, 2026-08-28).
      foot.appendChild(quietLine(W.deleteList, () => alertBox(W.deleteListAsk(existing.name), W.deleteListBody, W.deleteWithWants, async () => {
        const doomed = me.items.filter((x) => x.o === me.id && (x.l || []).includes(existing.id) && (x.l || []).length === 1);
        for (const x of doomed) await deletePiece(x);
        await emptyList(existing); await removeList(live());
        closeSheet();
      }, { also: { label: W.deleteListKeep, act: async () => { await emptyList(existing); await removeList(live()); closeSheet(); } } }), true));
    }
    if (!existing) setTimeout(() => name.focus({ preventScroll: true }), 50);
  });
}
/// Its pieces first leave a list that goes, back on the main list when it was
/// their only one, their visibility said again (WishlistStore.deleteList):
/// none is left pointing at a list that is gone.
async function emptyList(existing) {
  const main = me.lists.find((l) => l.isMain && l.creatorID === me.id);
  const moved = me.items.filter((x) => x.o === me.id && (x.l || []).includes(existing.id));
  const without = (x) => { const ids = (x.l || []).filter((id) => id !== existing.id); return !ids.length && main ? [main.id] : ids; };
  if (viaBridge()) {
    for (const x of moved) { const fresh = await Bridge().saveItem(x.id, bridgeBody(x, { listIDs: without(x) })); x.l = fresh.l; }
    return;
  }
  for (let i = 0; i < moved.length; i += 50) {
    const recs = moved.slice(i, i + 50).map((x) => {
      const ids = without(x), open = !ids.length || ids.some((id) => { const l = me.lists.find((y) => y.id === id); return l && !l.isPrivate; });
      return { recordType: "Item", recordName: x.id, recordChangeTag: x._tag, fields: { listIDs: f(ids.length ? ids : null, "STRING_LIST"), isPublic: f(open ? 1 : 0, "INT64") } };
    });
    const r1 = await db().saveRecords(recs);
    if (r1.hasErrors) throw new Error(r1.errors.map((e) => e.ckErrorCode).join(", "));
    for (const r of r1.records) { const x = me.items.find((y) => y.id === r.recordName); if (x) { x._tag = r.recordChangeTag; x.l = (r.fields.listIDs && r.fields.listIDs.value) || []; } }
  }
}

// ---------------------------------------------------------------------------
// Edit, delete: from the piece's cartel.
// ---------------------------------------------------------------------------
function openEditSheet(it) {
  openSheet((panel) => {
    const head = el("div", "whead"); head.appendChild(el("h2", "wtitle", W.editWant)); panel.appendChild(head);
    // A wish written by hand (SED-1116): no shop, brand or link to fix, its
    // price hers to give or not, its photo required.
    const free = !it.u;
    let go = null;
    const sync = () => { if (!free || !go) return; const p = wishProblem(card.read(), card); err.textContent = p || ""; go.disabled = !!p; };
    const card = editableCard(Object.assign({}, it), { whole: true, free, onChange: sync });
    panel.appendChild(card);
    const foot = el("div", "wfoot"); panel.appendChild(foot);
    const err = el("div", "wnote"); foot.appendChild(err);
    go = bar(W.save, async () => {
      const read = card.read(); if (!read.n) return;
      if (free) {
        // Her wish: its words and its photo, a price only if she gave one.
        const problem = wishProblem(read, card);
        if (problem) { err.textContent = problem; go.disabled = true; return; }
        if (!(typeof read.pa === "number" && read.pa > 0)) read.pa = null;
      } else {
        // No price, no saving (Agathe, 22/11): an edit cannot take it away.
        if (!(read.pa > 0)) { err.textContent = W.noPrice; card.querySelector("input[inputmode=decimal]").focus(); return; }
        if (looksImpossible(read.pa, read.pc || VIEWER)) { err.textContent = W.wrongPrice; card.querySelector("input[inputmode=decimal]").focus(); return; }
        if (read.u && !/^[a-z][a-z0-9+.-]*:/i.test(read.u)) read.u = "https://" + read.u;
        if (read.u && read.u !== it.u && !/^https?:\/\/[^\s/]+\.[^\s/]+/i.test(read.u)) { err.textContent = W.badLink; return; }
      }
      go.disabled = true;
      try { await updatePiece(it, read); closeSheet(); if (pieceOpen && pieceOpen.id === it.id) openPiece(it, true); }
      catch (e) { go.disabled = false; err.textContent = String(e && (e.message || e)); }
    });
    foot.appendChild(go);
    sync();
  });
}
/// The list's own record goes, after its pieces were seen to (deleteList).
async function removeList(existing) {
  if (viaBridge()) await Bridge().deleteList(existing.id);
  else {
    const res = await db().deleteRecords([{ recordName: existing.recordName, recordChangeTag: existing._tag }]);
    if (res.hasErrors) throw new Error(res.errors.map((e) => e.ckErrorCode).join(", "));
  }
  me.lists = me.lists.filter((x) => x.id !== existing.id);
  if (me.listID === existing.id) me.listID = null;
  paint();
}
/// The Mac's alert: a title, a line, Cancel and one act. A question with two
/// answers (a shared list's Yes and No) names its own Cancel and what it does.
/// `also` is a second way to say yes, on its own line above the two.
function alertBox(title, body, okLabel, onOk, { cancelLabel = null, onCancel = null, also = null } = {}) {
  const root = $("wAlert");
  root.querySelector(".atitle").textContent = title;
  const line = root.querySelector(".abody"); line.textContent = body; line.hidden = !body;
  const ok = root.querySelector(".aok"); ok.textContent = okLabel; ok.disabled = false;
  const cancel = root.querySelector(".acancel"); cancel.disabled = false;
  const plain = cancel.dataset.plain || (cancel.dataset.plain = cancel.textContent);
  cancel.textContent = cancelLabel || plain;
  root.hidden = false;
  const old = root.querySelector(".aalso"); if (old) old.remove();
  const third = also ? el("button", "aalso", also.label) : null;
  if (third) { third.type = "button"; root.querySelector(".abtns").insertAdjacentElement("beforebegin", third); }
  root.querySelector(".abtns").classList.toggle("tall", !!third);
  const close = () => { root.hidden = true; if (third) third.remove(); ok.onclick = null; cancel.onclick = null; cancel.textContent = plain; };
  const act = (fn) => async () => {
    ok.disabled = cancel.disabled = true; if (third) third.disabled = true;
    try { await fn(); close(); } catch (e) { ok.disabled = cancel.disabled = false; if (third) third.disabled = false; line.hidden = false; line.textContent = String(e && (e.message || e)); }
  };
  cancel.onclick = onCancel ? act(onCancel) : close;
  ok.onclick = act(onOk);
  if (third) third.onclick = act(also.act);
}
// The alert closes by its own two buttons, nothing else (as the Mac's).
layer($("wAlert"), $("wAlert").querySelector(".acard"), { isOpen: () => !$("wAlert").hidden });
function confirmDelete(it) {
  alertBox(it.rf ? W.unwantAsk : W.deleteAsk, it.rf ? W.unwantBody : W.deleteBody, it.rf ? W.unwant : W.delete, async () => { await deletePiece(it); closePiece(); });
}

/// In which lists (ListPickerSheet): tap to add or remove, a new list
/// inline; a piece left with no list goes back to the main one (toggleList).
function openListsSheet(it) {
  openSheet((panel) => {
    const head = el("div", "whead"); head.appendChild(el("h2", "wtitle", W.inWhichLists)); head.appendChild(el("p", "wsub", W.tapToAddRemove)); panel.appendChild(head);
    const box = el("div", "wlistsel"); const row = el("div", "wchips"); box.appendChild(row); panel.appendChild(box);
    const err = el("div", "wnote"); panel.appendChild(err);
    let busy = false;
    // Filed in a list, it leaves the main: the main is only where a piece
    // lives when no other list holds it (SED-1143, as in the apps).
    const offMain = (l) => (l || []).filter((id) => !me.lists.some((x) => x.id === id && x.isMain));
    const write = async (ids) => {
      const main = me.lists.find((l) => l.isMain && l.creatorID === me.id);
      if (!ids.length && main) ids = [main.id];
      const open = ids.some((id) => { const l = me.lists.find((y) => y.id === id); return l && !l.isPrivate; });
      if (viaBridge()) { const fresh = await Bridge().saveItem(it.id, bridgeBody(it, { listIDs: ids })); it.l = fresh.l; }
      else {
        const res = await db().saveRecords([{ recordType: "Item", recordName: it.id, recordChangeTag: it._tag, fields: { listIDs: f(ids, "STRING_LIST"), isPublic: f(open ? 1 : 0, "INT64") } }]);
        if (res.hasErrors) throw new Error(res.errors.map((e) => e.ckErrorCode).join(", "));
        it._tag = res.records[0].recordChangeTag; it.l = ids;
      }
      paint();
    };
    const draw = () => {
      row.innerHTML = "";
      const lists = me.lists.filter((l) => !l.isMain);
      lists.forEach((l, i) => {
        if (i) row.appendChild(el("span", "wdot", "·"));
        const on = (it.l || []).includes(l.id);
        const b = el("button", "wchip" + (on ? " on" : "")); b.type = "button";
        if (l.isPrivate) b.appendChild(lockIcon());
        b.appendChild(el("span", null, l.name));
        b.addEventListener("click", async () => {
          if (busy) return; busy = true; err.textContent = "";
          const ids = on ? (it.l || []).filter((id) => id !== l.id) : offMain(it.l).concat([l.id]);
          try { await write(ids); } catch (e) { err.textContent = String(e && (e.message || e)); }
          busy = false; draw();
        });
        row.appendChild(b);
      });
      if (lists.length) row.appendChild(el("span", "wdot", "·"));
      const nb = el("button", "wchip soft", W.newList); nb.type = "button";
      nb.addEventListener("click", () => newListInline(box, async (created) => { await write(offMain(it.l).concat([created.id])).catch((e) => { err.textContent = String(e && (e.message || e)); }); draw(); }));
      row.appendChild(nb);
    };
    draw();
    const foot = el("div", "wfoot"); foot.appendChild(bar(W.done, () => closeSheet())); panel.appendChild(foot);
  });
}

/// A new list made where she stands, under the chips, without leaving the
/// sheet she is in (the app stacks its sheet; the web has one panel).
function newListInline(host, onCreated) {
  if (host.querySelector(".wnewlist")) return;
  const box = el("div", "wnewlist");
  const name = textInput("", W.nameIt, { caps: "words" }); name.className = "wbig";
  let isPrivate = false;
  const priv = quietLine(W.visible, () => { isPrivate = !isPrivate; priv.textContent = isPrivate ? W.privateOnlyYou : W.visible; priv.classList.toggle("cobalt", isPrivate); }, true);
  const err = el("div", "wnote");
  const go = bar(W.create, async () => {
    const n = name.value.trim(); if (!n) { name.focus(); return; }
    go.disabled = true;
    try { const l = await saveList({ name: n, isMain: false, isPrivate }); box.remove(); await onCreated(l); }
    catch (e) { go.disabled = false; err.textContent = String(e && (e.message || e)); }
  });
  box.appendChild(name); box.appendChild(priv); box.appendChild(err); box.appendChild(go);
  host.appendChild(box);
  setTimeout(() => name.focus({ preventScroll: true }), 50);
}

/// Wish granted (SED-892), after one question: a gift, or she could not
/// resist; taking it back asks nothing (markReceived).
/// Hands back the note that was waiting with the gift, { text, from }: read
/// once, the day she shelves the piece, and cleared with it.
async function setGranted(it, how) {
  const on = !!how;
  let note = null;
  if (viaBridge()) {
    const r = await Bridge().received(it.id, on);
    if (r.unwrappingNote) note = { text: r.unwrappingNote, from: r.unwrappingFrom || "" };
    try { await Bridge().records([{ type: "Item", name: it.id, mode: "update", fields: { grantedHow: how || null } }]); } catch (e) { console.log("was it a gift", e); }
  } else {
    const res = await db().fetchRecords([{ recordName: it.id }], { desiredKeys: ["status", "reservedBy", "reservedNote"] });
    const r = res.records && res.records[0]; if (!r || !r.fields) throw new Error("read");
    const previous = r.fields.reservedBy && r.fields.reservedBy.value, veiled = on && v(r, "reservedNote");
    const fields = { status: f(on ? "purchased" : "available", "STRING"), reservedBy: f(on ? me.id : null, "STRING"), grantedHow: f(on ? how : null, "STRING"),
      receivedFrom: f(on && previous && previous !== me.id ? previous : null, "STRING") };
    if (on) fields.reservedNote = f(null, "STRING");
    const out = await db().saveRecords([{ recordType: "Item", recordName: it.id, recordChangeTag: r.recordChangeTag, fields }]);
    if (out.hasErrors) throw new Error(out.errors.map((e) => e.ckErrorCode).join(", "));
    it._tag = out.records[0].recordChangeTag;
    const text = veiled ? unveil(veiled, it.id) : "";
    if (text) note = { text, from: await signatureOf(previous) };
  }
  it.st = on ? "purchased" : "available"; it.rb = on ? me.id : undefined;
  paint();
  return note;
}
/// The note's veil (NoteVeil): the piece's own name laid over the words.
function unveil(blob, key) {
  try { const k = new TextEncoder().encode(key), b = Uint8Array.from(atob(blob), (c) => c.charCodeAt(0)); return new TextDecoder("utf-8", { fatal: true }).decode(b.map((x, i) => x ^ k[i % k.length])).trim(); } catch (e) { return ""; }
}
/// The hand that signed it: a member's name, or the first name typed on the
/// web page ("web:<name>:<token>"). A missing name never holds the note back.
async function signatureOf(by) {
  if (!by || by === me.id) return "";
  if (by.startsWith("web:")) { const parts = by.split(":").filter(Boolean); return parts.length >= 2 ? parts[1] : ""; }
  try { const p = (await peopleOf([by]))[0]; return (p && p.n) || ""; } catch (e) { return ""; }
}
/// The moment the gift reaches her hands (UnwrapNoteView): a breath, the
/// words develop, then who signed them.
function openUnwrapNote(note) {
  openSheet((panel) => {
    const box = el("div", "wunwrap"); panel.appendChild(box);
    box.append(el("p", "wuhead", W.noteWaiting), el("p", "wuwords", note.text));
    if (note.from) {
      const line = W.giftFrom(note.from), at = line.lastIndexOf(note.from), p = el("p", "wufrom");
      p.append(line.slice(0, at), el("b", null, note.from), line.slice(at + note.from.length)); box.appendChild(p);
    }
    const keep = quietLine(W.keepIt, () => closeSheet()); keep.classList.add("wukeep"); box.appendChild(keep);
  });
}
function askGranted(it) {
  openSheet((panel) => {
    const head = el("div", "whead"); head.appendChild(el("h2", "wtitle", W.wasGift)); panel.appendChild(head);
    const foot = el("div", "wfoot"); panel.appendChild(foot);
    const err = el("div", "wnote"); foot.appendChild(err);
    let busy = false;
    const answer = (how) => async () => {
      if (busy) return; busy = true;
      try {
        const note = await setGranted(it, how);
        if (note) { openUnwrapNote(note); if (pieceOpen && pieceOpen.id === it.id) openPiece(it, true); return; }
        closeSheet(); if (pieceOpen && pieceOpen.id === it.id) openPiece(it, true);
      } catch (e) { busy = false; err.textContent = String(e && (e.message || e)); }
    };
    foot.appendChild(bar(W.yesGift, answer("gift")));
    foot.appendChild(quietLine(W.noTreat, answer("treat"), true));
  });
}

// The quiet lines under Shop on her own piece (ProductDetailView.actionButtons).
/// A piece passed on, the same from her list, someone else's or the feed,
/// and the same on iPhone and Android (Agathe 13/12/2026: "cohérence
/// parfaite entre Android, iOS et web, tout le temps"): its Wantd link
/// alone, in the system's share sheet, else copied. The link carries its own
/// preview, the piece's photo and name, written by the server for WhatsApp
/// and the others, as Pinterest's links do. `copied` says so beside the line.
async function sharePiece(it, copied) {
  sentPiece(it);
  const url = "https://wantd.sedonatech.uk/i/" + String(it.id).toLowerCase();
  if (navigator.share) {
    try { await navigator.share({ url }); } catch (e) {}
    return;
  }
  try { await navigator.clipboard.writeText(url); if (copied) copied(); } catch (e) {}
}
/// Share touched on a piece of hers that only private lists hold: her choice
/// (SED-1135, Agathe 21/12/2026: "Oui, le montrer"). The server is told, so
/// that the link shows the piece; a private piece never sent stays silent.
async function sentPiece(it) {
  if (DEMO || !me.id || it.o !== me.id) return;
  const ids = it.l || [], hidden = new Set(me.lists.filter((l) => l.isPrivate).map((l) => l.id));
  if (!ids.length || !ids.every((id) => hidden.has(id))) return;
  for (let attempt = 0; attempt < 4; attempt++) {
    if (attempt) await new Promise((r) => setTimeout(r, 2000));
    try {
      const proof = await ratingProof();
      const r = await fetch(CHAT_BASE + "/sent", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ proof, piece: it.id }) });
      if (r.ok || [400, 401, 403].includes(r.status)) return;
    } catch (e) { console.log("sent", e); }
  }
}
/// The line "Share", and "Link copied" under it a moment when copied.
function shareLine(it) {
  const line = quietLine(W.share, () => sharePiece(it, () => {
    const note = el("div", "fstatus", W.copied);
    line.insertAdjacentElement("afterend", note);
    setTimeout(() => note.remove(), 2000);
  }));
  return line;
}

/// She rewanted this from someone: the want is hers, the credit is theirs,
/// and it survives them deleting their own copy (ProductDetailView). Their
/// list still holds it: it opens. It does not: said, and she stays put.
async function originLine(it) {
  if (DEMO || !it.rf || it.rf === me.id) return null;
  let p = null; try { p = (await peopleOf([it.rf]))[0]; } catch (e) {}
  const name = p && (p.n || p.h); if (!name) return null;
  const line = quietLine(W.rewantedFrom(name), async () => {
    line.disabled = true;
    let still = null;
    try {
      const theirs = viaBridge() ? (await Bridge().profile(p.h)).items.map((x) => ({ u: x.u, n: x.n }))
        : (await queryAll({ recordType: "Item", filterBy: [{ fieldName: "ownerID", comparator: "EQUALS", fieldValue: { value: it.rf } }] }, { resultsLimit: 200, desiredKeys: ["urlString", "name"] })).map((r) => ({ u: v(r, "urlString"), n: v(r, "name") }));
      // A wish with no link (SED-1116) is theirs still when its name is.
      still = it.u ? theirs.some((x) => x.u && urlKey(x.u) === urlKey(it.u)) : theirs.some((x) => !x.u && x.n === it.n);
    } catch (e) {}
    // A lookup that failed says nothing: let her through.
    if (still === false) { line.textContent = W.noLongerOn(name); line.classList.add("gone"); return; }
    line.disabled = false; closePiece(true); go({ tab: "friends", u: p.h });
  });
  line.classList.add("worigin");
  return line;
}

function ownActions(it) {
  if (DEMO || it.o !== me.id) return [];
  const edit = quietLine(W.edit, () => openEditSheet(it));
  const lists = quietLine(W.lists, () => openListsSheet(it));
  const had = isHad(it);
  const granted = quietLine(had ? W.grantedUndo : W.wishGranted, async () => {
    if (had) { try { await setGranted(it, null); if (pieceOpen && pieceOpen.id === it.id) openPiece(it, true); } catch (e) { console.log("granted", e); } }
    else askGranted(it);
  });
  if (had) granted.classList.add("cobalt");
  const del = quietLine(it.rf ? W.unwant : W.delete, () => confirmDelete(it));
  return [edit, lists, shareLine(it), moveToTopLine(it), granted, del].filter(Boolean);
}

// ---------------------------------------------------------------------------
// Sort, filter, grid, add: the row under the tabs.
// ---------------------------------------------------------------------------
function wireControls() {
  const sort = $("wSort");
  for (const [k, label] of [["manual", W.sortDefault], ["recent", W.sortNewest], ["oldest", W.sortOldest], ["priceAsc", W.sortPriceUp], ["priceDesc", W.sortPriceDown]]) {
    const o = el("option", null, label); o.value = k; sort.appendChild(o);
  }
  sort.value = me.sort;
  sort.addEventListener("change", () => { me.sort = sort.value; paint(); });
  $("wSortLabel").textContent = W.sort;
  $("wFilterLabel").textContent = W.filter;
  $("wGridLabel").textContent = W.view;
  const grid = $("wGrid");
  viewsInto(grid, me.view);
  grid.setAttribute("aria-label", W.gridView);
  grid.addEventListener("change", () => { me.view = grid.value; paintWall(); });
  $("wFilter").addEventListener("click", openFilterSheet);
  $("wAdd").addEventListener("click", openAddSheet);
  $("wAdd").setAttribute("aria-label", W.addTitle);
  buildDoor($("wDoorWays"));
  $("wFounder").textContent = W.founder;
  $("wMenu").addEventListener("click", () => { const m = $("wMenuBox"); m.hidden = !m.hidden; });
  $("wShare").setAttribute("aria-label", W.share);
  $("wShare").addEventListener("click", askShare);
  $("wWriteUsText").textContent = W.writeToUs; $("wWriteUs").addEventListener("click", openWriteToUs);
  // The invitation, the review, the Secret Santa: the app's own menu (ProfileMenuSheet).
  $("wInvite").textContent = W.inviteFriend; $("wInvite").addEventListener("click", inviteFriend);
  $("wSanta").textContent = W.secretSanta; $("wSanta").addEventListener("click", () => { $("wMenuBox").hidden = true; openSanta(); });
  $("wReview").textContent = W.leaveReview; $("wReview").href = REVIEW_URL; $("wReview").addEventListener("click", () => { $("wMenuBox").hidden = true; });
  $("wEditProfile").textContent = W.editProfile; $("wEditProfile").addEventListener("click", () => openProfileSheet(false));
  $("wPrivacy").textContent = W.privacy; $("wPrivacy").addEventListener("click", () => openLegal("privacy"));
  $("wTerms").textContent = W.terms; $("wTerms").addEventListener("click", () => openLegal("terms"));
  $("wSignOut").textContent = W.signOut;
  $("wSignOut").addEventListener("click", () => {
    $("wMenuBox").hidden = true;
    if (viaBridge()) { window.Account.signOut(); return; }
    const b = $("ckSignOut").querySelector(".apple-auth-button, button, [role=button], div"); if (b) b.click();
  });
}
const REVIEW_URL = "https://apps.apple.com/app/id6787658989?action=write-review";
/// Her words and the link (WANTDLinks.invite): the system's share sheet, else copied.
async function inviteFriend() {
  const url = "https://wantd.sedonatech.uk/invite/", b = $("wInvite");
  if (navigator.share && matchMedia("(pointer: coarse)").matches) { $("wMenuBox").hidden = true; try { await navigator.share({ text: W.inviteText, url }); } catch (e) {} return; }
  try { await navigator.clipboard.writeText(W.inviteText + "\n" + url); } catch (e) { return; }
  b.textContent = W.copied;
  setTimeout(() => { b.textContent = W.inviteFriend; }, 1800);
}

// ---------------------------------------------------------------------------
// Secret Santa (SED-603, SED-870): its screens live in santa.js, read the
// first time she opens them; the line that calls out a waiting name is here.
// ---------------------------------------------------------------------------
const santaKey = (what, group) => "wantd.santa." + what + "." + me.id + "." + group;
const santaSeen = (group) => Number(lsGet(santaKey("seen", group))) || 0;
const santaLeft = (group) => lsGet(santaKey("left", group)) === "1";
/// The circles she drew here, kept in this browser: a base that has not
/// caught up, or a server that does not know the question yet, loses none.
function santaKept(change) {
  const key = "wantd.santa.kept." + me.id;
  let all = []; try { all = JSON.parse(lsGet(key) || "[]"); } catch (e) {}
  if (!Array.isArray(all)) all = [];
  if (change) { all = change(all); lsSet(key, JSON.stringify(all.slice(0, 40))); }
  return all;
}
async function santaPost(path, body) {
  const res = await fetch(API + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return res.json();
}
async function santaDraws() {
  const who = me.id;
  let all = viaBridge() ? await Bridge().santa().catch((e) => { if (e.status === 404) return null; throw e; })
    : (await queryAll({ recordType: "SantaDraw", filterBy: [{ fieldName: "participantIDs", comparator: "LIST_CONTAINS", fieldValue: { value: me.id } }] },
      { resultsLimit: 200, desiredKeys: ["listUUID", "groupName", "round", "budget", "currencyCode", "eventDate", "drawnBy", "participantIDs"] }))
      .map((r) => ({ group: v(r, "listUUID"), name: v(r, "groupName") || null, round: v(r, "round") || 1, budget: v(r, "budget") || null, currency: v(r, "currencyCode") || null, eventDate: v(r, "eventDate") || null, drawnBy: v(r, "drawnBy") || "", count: (v(r, "participantIDs") || []).length }));
  if (me.id !== who) return [];
  // A draw whose answer never came: the server says whether it stands.
  for (const d of santaKept().filter((x) => x.trying)) {
    let r = null; try { r = await santaPost("/santa-mine", { listUUID: d.group, me: who }); } catch (e) {}
    if (me.id !== who) return [];
    if (r && r.target) { santaKept((old) => old.map((x) => { if (x.group !== d.group) return x; const y = Object.assign({}, x, { round: r.round || 1, count: r.count || x.count, at: Date.now() }); delete y.trying; return y; })); lsDel(santaKey("from", d.group)); }
    else if (r && (r.none || r.left) && Date.now() - (d.at || 0) > 120000) { santaKept((old) => old.filter((x) => x.group !== d.group)); lsDel(santaKey("from", d.group)); }
  }
  const kept = santaKept().filter((x) => !x.trying);
  if (!all) all = kept;
  else {
    const said = new Set(all.map((d) => String(d.group).toUpperCase()));
    all = all.concat(kept.filter((d) => !said.has(d.group) && Date.now() - (d.at || 0) < 120000));
    if (kept.length) santaKept((old) => old.filter((d) => d.trying || Date.now() - (d.at || 0) < 120000));
  }
  const out = [];
  for (const d of all) {
    if (!d.group) continue; d.group = String(d.group).toUpperCase();
    if (santaLeft(d.group)) continue;
    // A name changed since she saw it (someone left, her chain was mended)
    // is called out again (SantaAPI.settle).
    const seen = lsGet(santaKey("target", d.group));
    if (seen && santaSeen(d.group) >= d.round) {
      try {
        const now = await santaPost("/santa-mine", { listUUID: d.group, me: me.id });
        if (now.left) { lsSet(santaKey("left", d.group), "1"); continue; }
        if (now.target && now.target !== seen) lsSet(santaKey("seen", d.group), String(d.round - 1));
      } catch (e) {}
    }
    out.push(d);
  }
  return out;
}
async function santaRefresh() {
  const who = me.id;
  try { const all = await santaDraws(); if (me.id !== who) return; me.santa = all; paint(); } catch (e) { console.log("secret santa", e); }
}
/// Her circles, or straight to one name.
function openSanta(group) {
  if (DEMO) return;
  const kit = { el, W, T, me, bar, quietLine, textInput, openSheet, closeSheet, alertBox, memberPicker, peopleOf, dayField, money, post: santaPost, draws: santaDraws, kept: santaKept, key: santaKey, set: lsSet, get: lsGet, del: lsDel,
    isEmail, FOUNDER, viewer: VIEWER || "EUR", lang: LANG, locale: LOCALE, repaint: paint, visit: (h) => go({ tab: "friends", u: h }) };
  const start = () => window.WantdSanta.open(kit, typeof group === "string" ? group : null);
  if (window.WantdSanta) { start(); return; }
  const s = document.createElement("script");
  s.src = "/feed/santa.js?v=1"; s.onload = start; s.onerror = () => s.remove();
  document.head.appendChild(s);
}

/// The app's BudgetFilterSheet for any wall: `amounts` are the pieces' prices
/// in her money, `budget` the range in force, `onApply` gets the new one (null
/// for all of it). Her Wishlist and a visited list both open it, as in the app.
/// The feed's (SED-1086, `openTop`): its slider ends at `max`, short of the
/// dearest piece of the whole community, so its end means "and above"
/// ("£950+") and keeps no ceiling (Infinity). The feed's one Filter (Agathe,
/// 15 Dec 2026: "un filter où il y aura gender et les prix") adds whose
/// pieces above the budget: `sides` [[value, word]], `side` the one in force,
/// and `onFilter(range, side)` gets both together (Reset: the first side,
/// "" for Everyone, and no budget) in place of `onApply`.
function budgetSheet(amounts, budget, onApply, opts = {}) {
  const sided = Array.isArray(opts.sides) && typeof opts.onFilter === "function";
  // The app's BudgetFilterSheet, measure for measure (HomeView.swift):
  // Filter / Your budget, a glass card with From → To over the RangeSlider,
  // then Reset and Apply at the foot of a medium sheet.
  openSheet((panel) => {
    panel.classList.add("budget"); $("wSheet").classList.add("budget");
    const head = el("div", "bhead"); head.appendChild(el("h2", null, W.filter)); if (!sided) head.appendChild(el("p", null, W.yourBudget)); panel.appendChild(head);
    // Women, Men, Everyone, side by side in a card like the budget's, the
    // chosen one in cobalt; then "Your budget" over the budget's card.
    let chosen = sided ? (opts.side || "") : "";
    if (sided) {
      panel.classList.add("sided");
      const row = el("div", "wsides"); row.setAttribute("role", "radiogroup");
      const paintSides = () => row.querySelectorAll("button").forEach((b) => {
        const on = b.dataset.side === chosen;
        b.classList.toggle("on", on); b.setAttribute("aria-checked", on ? "true" : "false");
      });
      for (const [value, word] of opts.sides) {
        const b = el("button", null, word); b.type = "button"; b.dataset.side = value; b.setAttribute("role", "radio");
        b.addEventListener("click", () => { chosen = value; paintSides(); });
        row.appendChild(b);
      }
      paintSides();
      panel.appendChild(row);
      panel.appendChild(el("span", "blab", W.yourBudget));
    }
    const max = opts.max > 0 ? opts.max : Math.max(1, Math.ceil(Math.max(0, ...amounts.map((v) => v || 0))));
    const andAbove = () => !!opts.openTop && hi >= max;
    let lo = budget ? Math.max(0, Math.min(budget[0], max)) : 0;
    let hi = budget ? Math.max(0, Math.min(budget[1], max)) : max;
    const fmt = (v) => VIEWER ? money(Math.round(v), VIEWER) : String(Math.round(v));
    const card = el("div", "wbudget");
    const ends = el("div", "ends");
    const from = el("div", "end"); from.appendChild(el("span", "lab", W.from)); const fromV = el("span", "num"); from.appendChild(fromV);
    const to = el("div", "end to"); to.appendChild(el("span", "lab", W.to)); const toV = el("span", "num"); to.appendChild(toV);
    const arrow = document.createElementNS("http://www.w3.org/2000/svg", "svg"); arrow.setAttribute("viewBox", "0 0 11.3 9"); arrow.setAttribute("class", "arrow"); arrow.setAttribute("aria-hidden", "true");
    arrow.innerHTML = '<path d="M0.5 4.5h10.3M6.8 0.5l4 4-4 4"/>';
    ends.appendChild(from); ends.appendChild(arrow); ends.appendChild(to); card.appendChild(ends);
    // RangeSlider: the track spans the card, a thumb's centre sits on its value
    // (half a thumb past each end), the high thumb drawn over the low one.
    const slider = el("div", "wslider");
    slider.appendChild(el("div", "track")); const fill = el("div", "fill"); slider.appendChild(fill);
    const thumbLo = el("div", "thumb"), thumbHi = el("div", "thumb");
    slider.appendChild(thumbLo); slider.appendChild(thumbHi);
    card.appendChild(slider); panel.appendChild(card);
    const span = max, gap = span * 0.01;
    const rtl = () => document.documentElement.dir === "rtl";
    const draw = (animate) => {
      rollNumber(fromV, fmt(lo), animate); rollNumber(toV, fmt(hi) + (andAbove() ? "+" : ""), animate);
      thumbLo.style.insetInlineStart = (lo / span * 100) + "%"; thumbHi.style.insetInlineStart = (hi / span * 100) + "%";
      fill.style.insetInlineStart = (lo / span * 100) + "%"; fill.style.width = (Math.max(0, hi - lo) / span * 100) + "%";
      thumbLo.setAttribute("aria-valuenow", String(Math.round(lo))); thumbLo.setAttribute("aria-valuetext", fmt(lo));
      thumbHi.setAttribute("aria-valuenow", String(Math.round(hi))); thumbHi.setAttribute("aria-valuetext", fmt(hi) + (andAbove() ? "+" : ""));
    };
    const setLo = (v) => { lo = Math.min(Math.max(0, v), hi - gap); draw(true); };
    const setHi = (v) => { hi = Math.max(Math.min(span, v), lo + gap); draw(true); };
    const valueAt = (x) => { const r = slider.getBoundingClientRect(); const t = Math.max(0, Math.min(1, (rtl() ? r.right - x : x - r.left) / r.width)); return t * span; };
    for (const [thumb, set, label] of [[thumbLo, setLo, W.from], [thumbHi, setHi, W.to]]) {
      thumb.tabIndex = 0; thumb.setAttribute("role", "slider"); thumb.setAttribute("aria-label", label);
      thumb.setAttribute("aria-valuemin", "0"); thumb.setAttribute("aria-valuemax", String(Math.round(span)));
      thumb.addEventListener("keydown", (e) => {
        const cur = thumb === thumbLo ? lo : hi, step = span / 100, big = span / 10;
        const fwd = rtl() ? "ArrowLeft" : "ArrowRight", back = rtl() ? "ArrowRight" : "ArrowLeft";
        const next = { [fwd]: cur + step, ArrowUp: cur + step, [back]: cur - step, ArrowDown: cur - step, PageUp: cur + big, PageDown: cur - big, Home: 0, End: span }[e.key];
        if (next == null) return;
        e.preventDefault(); set(next);
      });
    }
    // One drag on the whole track, as the app's since SED-1014 (Floflo, 30 Nov:
    // "je ne peux pas descendre le curseur"): each thumb had its own, and once
    // From was pushed against To the finger always fell on To, drawn on top,
    // which cannot go below From. The nearest thumb answers; when they touch,
    // the finger's way chooses: back is From, forward is To.
    let moving = null, startX = 0;
    const pick = (which) => { moving = which; (which === "lo" ? thumbLo : thumbHi).focus({ preventScroll: true }); };
    slider.addEventListener("pointerdown", (e) => {
      e.preventDefault(); slider.setPointerCapture(e.pointerId); startX = e.clientX; moving = null;
      const v = valueAt(e.clientX), w = slider.getBoundingClientRect().width;
      if ((hi - lo) / span * w < 23.2) return;   // touching: the first move decides
      pick(Math.abs(v - lo) <= Math.abs(v - hi) ? "lo" : "hi");
      (moving === "lo" ? setLo : setHi)(v);
    });
    slider.addEventListener("pointermove", (e) => {
      if (!slider.hasPointerCapture(e.pointerId)) return;
      if (!moving) {
        const dx = (e.clientX - startX) * (rtl() ? -1 : 1);
        if (Math.abs(dx) < 2) return;
        pick(dx < 0 ? "lo" : "hi");
      }
      (moving === "lo" ? setLo : setHi)(valueAt(e.clientX));
    });
    const release = () => { moving = null; };
    slider.addEventListener("pointerup", release); slider.addEventListener("pointercancel", release);
    draw(false);
    const foot = el("div", "bfoot");
    const reset = el("button", "glass", W.reset); reset.type = "button";
    reset.addEventListener("click", () => { if (sided) opts.onFilter(null, ""); else onApply(null); closeSheet(); });
    const apply = el("button", "prominent", W.apply); apply.type = "button";
    apply.addEventListener("click", () => {
      const l = Math.round(lo), h = andAbove() ? Infinity : Math.round(hi);
      const range = (l <= 0 && h >= max) ? null : [l, h];
      if (sided) opts.onFilter(range, chosen); else onApply(range);
      closeSheet();
    });
    foot.appendChild(reset); foot.appendChild(apply); panel.appendChild(foot);
  });
}
function openFilterSheet() {
  budgetSheet(me.items.map(viewerAmount), me.budget, (range) => { me.budget = range; paint(); });
}

/// SwiftUI's .contentTransition(.numericText()) on the web: each character
/// that changes rolls out upward and in from below, blurred and faded, its
/// width easing to the new glyph's, with .snappy's timing. Characters are
/// matched from the trailing end, as a number's digits are. Reduce Motion:
/// a plain crossfade, as iOS does.
function rollNumber(node, text, animate) {
  const prev = node.__text || "";
  node.__text = text;
  node.setAttribute("aria-label", text);
  if (!animate || !prev || !node.animate) {
    node.innerHTML = "";
    for (const c of text) { const s = el("span", "ch", c); s.__c = c; s.setAttribute("aria-hidden", "true"); node.appendChild(s); }
    return;
  }
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const old = [...node.children];
  const chars = [...text];
  const timing = { duration: 420, easing: "cubic-bezier(0.25, 1, 0.3, 1)" };
  const leaving = { ...timing, fill: "forwards" };
  const fresh = [];
  const n = Math.max(old.length, chars.length);
  for (let k = 1; k <= n; k++) {
    const slot = old[old.length - k];
    const c = chars[chars.length - k];
    if (slot && c != null && slot.__c === c) { fresh.unshift(slot); continue; }
    const s = el("span", "ch"); s.setAttribute("aria-hidden", "true"); s.__c = c == null ? null : c;
    const was = slot ? slot.getBoundingClientRect().width : 0;
    if (c != null) s.appendChild(document.createTextNode(c));
    if (slot && slot.__c != null) {
      const out = el("span", "out", slot.__c);
      s.appendChild(out);
      out.animate(still ? [{ opacity: 1 }, { opacity: 0 }] : [
        { transform: "translateY(0)", opacity: 1, filter: "blur(0)" },
        { transform: "translateY(-0.55em)", opacity: 0, filter: "blur(3px)" }], leaving).onfinish = () => out.remove();
    }
    s.__was = was;
    fresh.unshift(s);
  }
  for (const s of old) if (!fresh.includes(s)) s.remove();
  node.innerHTML = ""; fresh.forEach((s) => node.appendChild(s));
  for (const s of fresh) {
    if (s.__was === undefined) continue;
    const was = s.__was; delete s.__was;
    const now = s.__c == null ? 0 : (() => { const t = s.firstChild; const r = document.createRange(); r.selectNodeContents(t); return r.getBoundingClientRect().width; })();
    if (s.__c == null) { s.style.width = "0px"; s.animate([{ width: was + "px" }, { width: "0px" }], leaving).onfinish = () => s.remove(); continue; }
    s.animate([{ width: was + "px" }, { width: now + "px" }], timing);
    const inner = s.firstChild;
    const wrap = el("span"); wrap.style.display = "inline-block"; s.replaceChild(wrap, inner); wrap.appendChild(inner);
    wrap.animate(still ? [{ opacity: 0 }, { opacity: 1 }] : [
      { transform: "translateY(0.55em)", opacity: 0, filter: "blur(3px)" },
      { transform: "translateY(0)", opacity: 1, filter: "blur(0)" }], timing);
  }
}

// ---------------------------------------------------------------------------
// The entrance of someone new, as the app's OnboardingView from her name on
// (the door before it is the sign-in): what should we call her, the day to
// spoil her, whose pieces her feed shows, where she heard of us, the welcome.
// Her profile is written the
// moment she says who she is; her birthday, then the founder she follows
// from day one, are written at "Open my list". A member never sees it: it
// opens only when her profile was read and there is none.
// ---------------------------------------------------------------------------
// Family and friends replaced "A friend told me", and Snapchat, Google and
// ChatGPT joined (Agathe, 15 Dec 2026), as on iPhone, Mac and Android.
const HEARD = ["Family and friends", "TikTok", "Instagram", "Pinterest", "Snapchat", "YouTube", "X", "Google", "ChatGPT", "App Store", "Somewhere else"];
// The answers' marks: Simple Icons (CC0), OpenAI from Lobe Icons (MIT), and two
// drawn here for the answers that are not a brand. currentColor: one ink with the text.
const HEARD_MARKS = {
  "TikTok": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z\"/></svg>",
  "Instagram": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077\"/></svg>",
  "Pinterest": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z\"/></svg>",
  "Snapchat": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z\"/></svg>",
  "YouTube": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z\"/></svg>",
  "X": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z\"/></svg>",
  "Google": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z\"/></svg>",
  "ChatGPT": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill-rule=\"evenodd\" d=\"M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z\"/></svg>",
  "App Store": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8.8086 14.9194l6.1107-11.0368c.0837-.1513.1682-.302.2437-.4584.0685-.142.1267-.2854.1646-.4403.0803-.3259.0588-.6656-.066-.9767-.1238-.3095-.3417-.5678-.6201-.7355a1.4175 1.4175 0 0 0-.921-.1924c-.3207.043-.6135.1935-.8443.4288-.1094.1118-.1996.2361-.2832.369-.092.1463-.175.2979-.259.4492l-.3864.6979-.3865-.6979c-.0837-.1515-.1667-.303-.2587-.4492-.0837-.1329-.1739-.2572-.2835-.369-.2305-.2353-.5233-.3857-.844-.429a1.4181 1.4181 0 0 0-.921.1926c-.2784.1677-.4964.426-.6203.7355-.1246.311-.1461.6508-.066.9767.038.155.0962.2984.1648.4403.0753.1564.1598.307.2437.4584l1.248 2.2543-4.8625 8.7825H2.0295c-.1676 0-.3351-.0007-.5026.0092-.1522.009-.3004.0284-.448.0714-.3108.0906-.5822.2798-.7783.548-.195.2665-.3006.5929-.3006.9279 0 .3352.1057.6612.3006.9277.196.2683.4675.4575.7782.548.1477.043.296.0623.4481.0715.1675.01.335.009.5026.009h13.0974c.0171-.0357.059-.1294.1-.2697.415-1.4151-.6156-2.843-2.0347-2.843zM3.113 18.5418l-.7922 1.5008c-.0818.1553-.1644.31-.2384.4705-.067.1458-.124.293-.1611.452-.0785.3346-.0576.6834.0645 1.0029.1212.3175.3346.583.607.7549.2727.172.5891.2416.9013.1975.3139-.044.6005-.1986.8263-.4402.1072-.1148.1954-.2424.2772-.3787.0902-.1503.1714-.3059.2535-.4612L6 19.4636c-.0896-.149-.9473-1.4704-2.887-.9218m20.5861-3.0056a1.4707 1.4707 0 0 0-.779-.5407c-.1476-.0425-.2961-.0616-.4483-.0705-.1678-.0099-.3352-.0091-.503-.0091H18.648l-4.3891-7.817c-.6655.7005-.9632 1.485-1.0773 2.1976-.1655 1.0333.0367 2.0934.546 3.0004l5.2741 9.3933c.084.1494.167.299.2591.4435.0837.131.1739.2537.2836.364.231.2323.5238.3809.8449.4232.3192.0424.643-.0244.9217-.1899.2784-.1653.4968-.4204.621-.7257.1246-.3072.146-.6425.0658-.9641-.0381-.1529-.0962-.2945-.165-.4346-.0753-.1543-.1598-.303-.2438-.4524l-1.216-2.1662h1.596c.1677 0 .3351.0009.5029-.009.1522-.009.3007-.028.4483-.0705a1.4707 1.4707 0 0 0 .779-.5407A1.5386 1.5386 0 0 0 24 16.452a1.539 1.539 0 0 0-.3009-.9158Z\"/></svg>",
  "Family and friends": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" class=\"line\"><path d=\"M9 4.8a3.2 3.2 0 1 0 0 6.4a3.2 3.2 0 1 0 0-6.4zM3.5 19c0-3.3 2.5-5.5 5.5-5.5s5.5 2.2 5.5 5.5M15.2 5.6a2.7 2.7 0 1 1 1.3 5.1M16.4 13.6c2.6.2 4.6 2.3 4.6 5.4\"/></svg>",
  "Somewhere else": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 10.4a1.6 1.6 0 1 0 0 3.2a1.6 1.6 0 1 0 0-3.2zM12 10.4a1.6 1.6 0 1 0 0 3.2a1.6 1.6 0 1 0 0-3.2zM19 10.4a1.6 1.6 0 1 0 0 3.2a1.6 1.6 0 1 0 0-3.2z\"/></svg>",
};
const entry = { open: false, preview: false, name: "", hasBirthday: false, birthday: null, heard: null, other: "", heardSent: false, handle: null, chain: Promise.resolve(true) };
// ---------------------------------------------------------------------------
// Edit profile (SED-967): the app's ProfileEditSheet, field for field. Her
// photo, her name, her username, her birthday, the money every price is
// shown in, and the legal texts. Leaving Wantd and the duplicates cleanup
// are still the app's alone.
// ---------------------------------------------------------------------------
const CURRENCY_KEY = "wantd.currency";
/// "wtd-" and 2 to 15 letters or digits (ProfileStore.isValidHandle).
const validHandle = (h) => /^wtd-[a-z0-9]{2,15}$/.test(h);
/// What she types after "@wtd-": accents folded, lower case, letters and
/// digits only, 15 at most (the app filters the field the same way).
const handleTyped = (t) => String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 15);
function chevronIcon() { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 8 12"); s.innerHTML = '<path d="M2 1.5 6.5 6 2 10.5"/>'; s.classList.add("wpchev"); return s; }
/// The app's CurrencyPickerSheet: its six first (EUR, USD, GBP, CHF, AUD,
/// CAD), then every other ISO money by its code, each "CODE · its name" in
/// her language.
const CURRENCY_FAVORITES = ["EUR", "USD", "GBP", "CHF", "AUD", "CAD"];
function currencyChoices(current) {
  let all = CURRENCIES.slice();
  try { all = Intl.supportedValuesOf("currency"); } catch (e) {}
  const rest = all.filter((c) => !CURRENCY_FAVORITES.includes(c)).sort();
  const codes = CURRENCY_FAVORITES.concat(rest);
  if (current && !codes.includes(current)) codes.push(current);
  let names = null; try { names = new Intl.DisplayNames([LOCALE], { type: "currency" }); } catch (e) {}
  return codes.map((c) => ({ code: c, name: (names && names.of(c)) || c }));
}
function openProfileSheet(preview) {
  $("wMenuBox").hidden = true;
  const p = preview ? { h: "wtd-agathe", n: "Agathe", avatarURL: null, emoji: null, b: new Date(2001, 3, 1, 12).getTime() } : Object.assign({}, me.profile || {});
  const kept = (() => { try { return localStorage.getItem(CURRENCY_KEY) || ""; } catch (e) { return ""; } })();
  // photo: undefined = as it is, a Blob = a new one, null = her initial.
  const draft = { name: p.n || "", core: (p.h || "").startsWith("wtd-") ? p.h.slice(4) : "", photo: undefined,
                  hasBirthday: !!p.b, birthday: p.b ? new Date(p.b) : null, currency: kept || VIEWER || "EUR", status: "unchanged" };
  let wheels = null, objectURL = null, checkSeq = 0, checkTimer = null;
  openSheet((panel) => {
    const head = el("div", "whead"); head.appendChild(el("h2", "wtitle", W.editProfile)); panel.appendChild(head);
    const body = el("div", "wprofile"); panel.appendChild(body);

    // The photo, with her initial when there is none.
    const photo = el("div", "wpavatar");
    const face = el("div", "wpface"); photo.appendChild(face);
    const pills = el("div", "wppills");
    const file = el("input"); file.type = "file"; file.accept = "image/*"; file.hidden = true;
    const choose = el("button", "wpill", W.choosePhoto); choose.type = "button"; choose.addEventListener("click", () => file.click());
    const initial = el("button", "wpill soft", W.useInitial); initial.type = "button";
    pills.append(choose, initial, file); photo.appendChild(pills); body.appendChild(photo);
    const paintFace = () => {
      if (objectURL) { URL.revokeObjectURL(objectURL); objectURL = null; }
      let url = null;
      if (draft.photo instanceof Blob) url = objectURL = URL.createObjectURL(draft.photo);
      else if (draft.photo === undefined) url = p.avatarURL || null;
      const emoji = draft.photo === undefined ? p.emoji : null;
      face.replaceChildren(avatarNode({ n: draft.name.trim() || p.n || "?", h: p.h, e: emoji, avatarURL: url }, 100));
      initial.hidden = !url;
    };
    initial.addEventListener("click", () => { draft.photo = null; paintFace(); });
    file.addEventListener("change", async () => {
      const chosen = file.files && file.files[0]; file.value = "";
      if (!chosen) return;
      try { draft.photo = await downsample(chosen, 400); paintFace(); } catch (e) { console.log("profile photo", e); }
    });
    paintFace();

    // Her name.
    const nameSec = el("div", "wpsec"); nameSec.appendChild(el("div", "wplabel", W.nameLabel));
    const nameCap = el("label", "wcap"); const nameIn = textInput(draft.name, W.yourName, { caps: "words" }); nameIn.maxLength = 40;
    nameIn.addEventListener("input", () => { draft.name = nameIn.value; if (draft.photo !== undefined || !p.avatarURL) paintFace(); });
    nameCap.appendChild(nameIn); nameSec.appendChild(nameCap); body.appendChild(nameSec);

    // Her username, checked while she types.
    const userSec = el("div", "wpsec"); userSec.appendChild(el("div", "wplabel", W.username));
    const userCap = el("label", "wcap"); userCap.appendChild(el("span", "wppre", "@wtd-"));
    const userIn = textInput(draft.core, W.usernamePrompt, { caps: "none" }); userIn.autocorrect = "off";
    userCap.appendChild(userIn); userSec.appendChild(userCap);
    const hint = el("div", "wphint"); userSec.appendChild(hint); body.appendChild(userSec);
    const showStatus = () => {
      const s = draft.status;
      hint.className = "wphint" + (s === "available" ? " ok" : s === "taken" ? " bad" : "");
      hint.textContent = s === "invalid" ? W.handleInvalid : s === "checking" ? W.handleChecking : s === "available" ? W.handleAvailable(draft.core)
        : s === "taken" ? W.handleTaken : s === "offline" ? W.handleOffline : W.handleHint;
      go.disabled = s === "taken" || s === "invalid" || s === "checking";
    };
    userIn.addEventListener("input", () => {
      const typed = handleTyped(userIn.value);
      if (typed !== userIn.value) userIn.value = typed;
      draft.core = typed;
      clearTimeout(checkTimer);
      const candidate = "wtd-" + typed, seq = ++checkSeq;
      if (!typed || candidate === p.h) { draft.status = "unchanged"; showStatus(); return; }
      if (!validHandle(candidate)) { draft.status = "invalid"; showStatus(); return; }
      draft.status = "checking"; showStatus();
      checkTimer = setTimeout(async () => {
        const st = preview ? { state: "available" } : await handleState(candidate);
        if (seq !== checkSeq) return;
        draft.status = st.state === "available" ? (st.record && st.record.h === p.h ? "unchanged" : "available") : st.state === "taken" ? "taken" : "offline";
        showStatus();
      }, 450);
    });

    // Her birthday, on the same wheels as the entrance.
    const bdSec = el("div", "wpsec");
    const bdRow = el("button", "wpswitchrow"); bdRow.type = "button"; bdRow.setAttribute("role", "switch");
    bdRow.appendChild(el("span", null, W.addBirthday)); const knob = el("span", "wswitch"); bdRow.appendChild(knob);
    bdSec.appendChild(bdRow);
    const bdBox = el("div", "wpwheels"); bdSec.appendChild(bdBox); body.appendChild(bdSec);
    const paintBirthday = () => {
      bdRow.setAttribute("aria-checked", draft.hasBirthday ? "true" : "false");
      bdBox.hidden = !draft.hasBirthday;
      if (draft.hasBirthday && !wheels) {
        wheels = dateWheels((date) => { draft.birthday = date; }, draft.birthday);
        bdBox.appendChild(wheels);
      }
    };
    bdRow.addEventListener("click", () => {
      draft.hasBirthday = !draft.hasBirthday;
      if (draft.hasBirthday && !draft.birthday) draft.birthday = new Date(new Date().getFullYear() - 25, 0, 1, 12);
      paintBirthday();
      if (draft.hasBirthday && wheels) requestAnimationFrame(() => wheels.seat());
    });
    paintBirthday();

    // The money every price is shown in, on this device (the app keeps it
    // on the phone too: wantd.currency).
    const curSec = el("div", "wpsec"); curSec.appendChild(el("div", "wplabel", W.pricesIn));
    const curBox = el("label", "wpcur");
    const curText = el("span", "wpcurcode", draft.currency); curBox.appendChild(curText);
    const updown = document.createElementNS("http://www.w3.org/2000/svg", "svg"); updown.setAttribute("viewBox", "0 0 8 12"); updown.innerHTML = '<path d="M1.5 4.5 4 2l2.5 2.5M1.5 7.5 4 10l2.5-2.5"/>'; updown.classList.add("wpchev"); curBox.appendChild(updown);
    const curSel = el("select"); curSel.setAttribute("aria-label", W.pricesIn);
    for (const c of currencyChoices(draft.currency)) { const o = el("option", null, c.code + " · " + c.name); o.value = c.code; curSel.appendChild(o); }
    curSel.value = draft.currency;
    curSel.addEventListener("change", () => { draft.currency = curSel.value; curText.textContent = curSel.value; });
    curBox.appendChild(curSel); curSec.appendChild(curBox); body.appendChild(curSec);

    // One copy of each product (WishlistStore.removeDuplicateItems).
    const care = el("div", "wpsec"); care.appendChild(el("div", "wplabel", W.wishlistWord));
    const careBox = el("div", "wpgroup"), clean = el("button", "wprow"); clean.type = "button";
    clean.append(el("span", null, W.cleanUp), chevronIcon());
    clean.addEventListener("click", async () => {
      if (clean.disabled) return; clean.disabled = true;
      let said = "";
      try { const n = preview ? 0 : await removeDuplicates(); said = n === 0 ? W.noDuplicates : n === 1 ? W.oneDuplicate : W.duplicatesN(n); }
      catch (e) { console.log("duplicates", e); said = W.didNotGo; }
      clean.disabled = false; clean.lastChild.remove(); const r = el("i", null, said); r.setAttribute("role", "status"); clean.appendChild(r);
    });
    careBox.appendChild(clean); care.appendChild(careBox); body.appendChild(care);

    // The legal texts, and the one honest line the affiliation needs.
    const legal = el("div", "wpsec"); legal.appendChild(el("div", "wplabel", W.legal));
    const group = el("div", "wpgroup");
    for (const [label, which] of [[W.privacy, "privacy"], [W.terms, "terms"]]) {
      const row = el("button", "wprow"); row.type = "button"; row.appendChild(el("span", null, label)); row.appendChild(chevronIcon());
      row.addEventListener("click", () => openLegal(which)); group.appendChild(row);
    }
    legal.appendChild(group); legal.appendChild(el("div", "wpsmall", W.commission)); body.appendChild(legal);

    // Leaving for good: quiet, but present.
    const danger = el("div", "wpsec wpdanger"), end = quietLine(W.deleteAccount, () => openLeaving(preview), true); danger.appendChild(end); body.appendChild(danger);

    const foot = el("div", "wfoot"); panel.appendChild(foot);
    const err = el("div", "wnote"); foot.appendChild(err);
    const go = bar(W.save, async () => {
      go.disabled = true; go.textContent = W.saving; err.textContent = "";
      const result = await saveProfile(p, draft, preview);
      go.textContent = W.save;
      if (result === "ok") {
        const moneyMoved = draft.currency !== (kept || VIEWER || "EUR");
        if (moneyMoved) { try { localStorage.setItem(CURRENCY_KEY, draft.currency); } catch (e) {} }
        closeSheet();
        if (moneyMoved && !preview) setTimeout(() => location.reload(), 340); else paint();
        return;
      }
      if (result === "taken" || result === "invalid") { draft.status = result; showStatus(); }
      else { err.textContent = W.connIssue; go.disabled = false; }
    });
    foot.appendChild(go);
    showStatus();
  });
  if (wheels) wheels.seat();
}
/// Rename first, then the edits, onto whichever record is hers now
/// (ProfileEditSheet.saveAll): "ok", "taken", "invalid" or "error".
/// One copy of a product stays, the one with her own photo, else the oldest,
/// and takes the lists, the star and the note of those that go; her want of
/// the product stands. A wish already granted is no duplicate of a new one,
/// and a copy with another note of hers is kept. The same rule on every
/// device; how many left.
async function removeDuplicates() {
  const words = (x) => (x.note && x.note.trim() ? x.note : null);
  // Read now: a copy this page still shows may be gone from another device,
  // and the last one is never taken.
  const today = (viaBridge() ? (await Bridge().mine()).items : await herItems()).filter((x) => x.n), known = new Map(me.items.map((x) => [x.id, x]));
  me.items = today.map((x) => (known.has(x.id) ? Object.assign(known.get(x.id), x) : x));
  const stands = async (id) => { if (viaBridge()) { const x = await Bridge().item(id); return !!x && x.id === id; } const res = await db().fetchRecords([{ recordName: id }], { desiredKeys: ["urlString"] }); return !!(res.records && res.records[0] && res.records[0].fields); };
  const groups = new Map();
  for (const x of me.items) if (x.u && x.o === me.id && !isHad(x)) { const k = urlKey(x.u); groups.set(k, (groups.get(k) || []).concat([x])); }
  let gone = 0;
  for (const same of groups.values()) {
    if (same.length < 2) continue;
    const byAge = same.slice().sort((a, b) => a.at - b.at || (a.id < b.id ? -1 : 1));
    const kept = byAge.find((x) => x.op === 1) || byAge[0];
    const note = words(kept) || byAge.map(words).find(Boolean) || null;
    const rest = byAge.filter((x) => x !== kept && (!words(x) || words(x) === note));
    if (!rest.length) continue;
    if (!(await stands(kept.id).catch(() => false))) continue;
    const ids = [...new Set((kept.l || []).concat(...rest.map((x) => x.l || [])))], star = !!kept.mw || rest.some((x) => x.mw);
    // The one that stays first: a stop midway leaves two, never none.
    if (ids.length !== (kept.l || []).length || star !== !!kept.mw || (note && !words(kept))) {
      if (viaBridge()) Object.assign(kept, await Bridge().saveItem(kept.id, bridgeBody(kept, Object.assign({ listIDs: ids, mostWanted: star }, note ? { personalNote: note } : {}))));
      else {
        const open = ids.some((id) => { const l = me.lists.find((y) => y.id === id); return l && !l.isPrivate; });
        const fields = { listIDs: f(ids.length ? ids : null, "STRING_LIST"), isPublic: f(open ? 1 : 0, "INT64"), mostWanted: f(star ? 1 : 0, "INT64") };
        if (note) fields.personalNote = f(note, "STRING");
        const res = await db().saveRecords([{ recordType: "Item", recordName: kept.id, recordChangeTag: kept._tag, fields }]);
        if (res.hasErrors) throw new Error(res.errors[0].ckErrorCode);
        kept._tag = res.records[0].recordChangeTag;
      }
      kept.l = ids; kept.mw = star ? 1 : undefined; if (note) kept.note = note;
    }
    if (viaBridge()) await Bridge().records([], rest.map((x) => ({ name: x.id })));
    else { const res = await db().deleteRecords(rest.map((x) => ({ recordName: x.id }))); if (res.hasErrors && !res.errors.every((e) => e.ckErrorCode === "NOT_FOUND")) throw new Error(res.errors[0].ckErrorCode); }
    const out = new Set(rest.map((x) => x.id)); me.items = me.items.filter((x) => !out.has(x.id)); gone += rest.length;
  }
  if (gone) { paint(); keepSnapshot(); }
  return gone;
}

/// Why she leaves, asked once and never a condition (LeavingSheet), then the
/// one question before everything goes.
function openLeaving(preview) {
  openSheet((panel) => {
    panel.classList.add("better");
    const box = el("div", "wleave"); panel.appendChild(box);
    box.append(el("h2", "wbtitle", W.helpMe), el("p", "wbline", W.whyLeave));
    const t = textInput("", W.writeToAgathe, { multiline: true }); t.className = "wleavewords"; t.maxLength = 2000; t.setAttribute("aria-label", W.writeToAgathe); box.appendChild(t);
    const acts = el("div", "wleaveacts"), err = el("div", "wnote"); box.append(acts, err);
    const ask = (reason) => {
      if (reason && !preview) sendFeedbackNamed("Left: " + reason);
      acts.hidden = t.hidden = true;
      alertBox(W.deleteAccountAsk, W.deleteAccountBody, W.deleteEverything, async () => {
        if (preview) { closeSheet(); return; }
        $("wAlert").querySelector(".aok").textContent = W.deletingAccount;
        let ok = false; try { ok = await deleteAccount(); } catch (e) { console.log("account", e); }
        if (!ok) throw new Error(viaBridge() ? W.unreachable : W.cloudUnreached);
        closeSheet();
      }, { onCancel: async () => closeSheet() });
    };
    acts.append(quietLine(W.send, () => ask(t.value.trim())), quietLine(W.ratherNot, () => ask(""), true));
    acts.firstChild.classList.add("cobalt");
  });
}
/// Her account erased everywhere, then this browser (CloudKitService
/// .deleteAccount): her pieces, her want marks, her lists, both sides of
/// every follow, the profile last, so that a stop midway can be tried again.
async function deleteAccount() {
  const id = me.id, handle = me.profile && me.profile.h;
  if (!id) return false;
  if (viaBridge()) { if ((await Bridge().deleteAccount()).deleted !== true) return false; forgetHere(id); window.Account.signOut(); return true; }
  const names = async (recordType, fieldName) => (await queryAll({ recordType, filterBy: [{ fieldName, comparator: "EQUALS", fieldValue: { value: id } }] }, { resultsLimit: 200, desiredKeys: [fieldName] })).map((r) => r.recordName);
  const sweep = async () => {
    const all = [...new Set([].concat(await names("Item", "ownerID"), await names("Rewant", "userID"), await names("List", "ownerID"), await names("Follow", "followerID"), await names("Follow", "followedID")))];
    const failed = [];
    for (let i = 0; i < all.length; i += 100) {
      const res = await db().deleteRecords(all.slice(i, i + 100).map((recordName) => ({ recordName })));
      if (res.hasErrors) failed.push(...res.errors.filter((e) => e.ckErrorCode !== "NOT_FOUND").map((e) => e.recordName || "?"));
    }
    return failed;
  };
  let left = await sweep();
  if (left.length) left = await sweep();
  if (left.length) { console.log("account: still there", left.length); return false; }
  if (handle) { const res = await db().deleteRecords([{ recordName: "profile-" + handle }]); if (res.hasErrors && !res.errors.every((e) => e.ckErrorCode === "NOT_FOUND")) return false; }
  // Agathe's answers to her go too (SED-833).
  const secret = lsGet(chatSecretKey(id));
  if (secret) { try { await fetch(CHAT_BASE + "/chat/forget", { method: "POST", headers: { Authorization: "Bearer " + secret } }); } catch (e) {} }
  await forgetWaysIn(id);
  forgetHere(id);
  const b = $("ckSignOut").querySelector(".apple-auth-button, button, [role=button], div"); if (b) b.click();
  return true;
}
/// The ways into an iCloud member's account the server keeps (her proven
/// address, Google, Apple's window) go with it, as on the iPhone. Her Apple
/// session proves who asks (CloudKit JS keeps it in this cookie, as
/// connect.html reads it). Never holds the deletion back.
async function forgetWaysIn(id) {
  try {
    const cookie = document.cookie.split(";").map((c) => c.trim()).filter((c) => c.startsWith(window.WANTD_CK.container + "=")).pop();
    if (!cookie) return;
    await window.Account.forgetWays(cookie.slice(cookie.indexOf("=") + 1), id);
  } catch (e) { console.log("ways in", e); }
}
function forgetHere() {
  dropSnapshots();
  try { for (const k of Object.keys(localStorage)) if (k.startsWith("wantd.") && k !== "wantd.account.v1") localStorage.removeItem(k); } catch (e) {}
}

async function saveProfile(p, draft, preview) {
  if (preview || DEMO) return "ok";
  const name = draft.name.trim() && draft.name.trim() !== "You" ? draft.name.trim() : p.n;
  const birthday = draft.hasBirthday && draft.birthday ? draft.birthday.getTime() : null;
  const wanted = draft.core ? "wtd-" + draft.core : p.h;
  if (wanted !== p.h && !validHandle(wanted)) return "invalid";
  try {
    if (viaBridge()) {
      let handle = p.h;
      if (wanted !== p.h) {
        try { handle = (await Bridge().renameProfile(wanted)).h || wanted; }
        catch (e) { return e && e.code === "handle_taken" ? "taken" : "error"; }
      }
      const body = { handle, displayName: name, birthday, currency: draft.currency };
      if (draft.photo instanceof Blob) body.avatarJpegBase64 = await blobBase64(draft.photo);
      else if (draft.photo === null) body.removeAvatar = true;
      const saved = await Bridge().putProfile(body);
      me.profile = Object.assign({}, me.profile, { h: saved.h || handle, n: saved.n || name, avatarURL: saved.avatarURL || null, emoji: saved.emoji || null, b: saved.b || birthday, cu: saved.cu || draft.currency });
      keepHandle(me.profile.h);
      return "ok";
    }
    const got = await db().fetchRecords([{ recordName: "profile-" + p.h }]);
    const r = got.records && got.records[0];
    if (!r || !r.fields || v(r, "ownerID") !== me.id) return "error";
    // Her money travels with her profile (SED-1002).
    const fields = { displayName: f(name, "STRING"), birthday: f(birthday, "TIMESTAMP"), currency: f(draft.currency, "STRING") };
    if (draft.photo instanceof Blob) { fields.avatarAsset = { value: draft.photo }; fields.avatarEmoji = f(null, "STRING"); }
    else if (draft.photo === null) { fields.avatarAsset = { value: null }; fields.avatarEmoji = f(null, "STRING"); }
    let saved;
    if (wanted !== p.h) {
      // A plain insert on the new name (claimProfile): refused when someone
      // holds it. Her photo is carried over; the old record goes after.
      fields.handle = f(wanted, "STRING"); fields.ownerID = f(me.id, "STRING");
      if (draft.photo === undefined) {
        const emoji = v(r, "avatarEmoji"); if (emoji) fields.avatarEmoji = f(emoji, "STRING");
        const asset = r.fields.avatarAsset && r.fields.avatarAsset.value && r.fields.avatarAsset.value.downloadURL;
        if (asset) {
          const res = await fetch(String(asset).replace("${f}", "avatar.jpg"));
          if (!res.ok) return "error";
          fields.avatarAsset = { value: await res.blob() };
        }
      }
      const out = await db().saveRecords([{ recordType: "Profile", recordName: "profile-" + wanted, fields }]);
      if (out.hasErrors) { const now = await handleState(wanted); return now.state === "taken" ? "taken" : "error"; }
      saved = out.records[0];
      try { await db().deleteRecords([r]); } catch (e) { console.log("old profile kept", e); }
      keepHandle(wanted);
    } else {
      const out = await db().saveRecords([{ recordType: "Profile", recordName: r.recordName, recordChangeTag: r.recordChangeTag, fields }]);
      if (out.hasErrors) return "error";
      saved = out.records[0];
    }
    const asset = saved && saved.fields && saved.fields.avatarAsset && saved.fields.avatarAsset.value && saved.fields.avatarAsset.value.downloadURL;
    me.profile = Object.assign({}, me.profile, { h: wanted, n: name, b: birthday, cu: draft.currency,
      avatarURL: asset ? String(asset).replace("${f}", "avatar.jpg") : null, emoji: (saved && v(saved, "avatarEmoji")) || null });
    return "ok";
  } catch (e) {
    console.log("profile not saved", e);
    return "error";
  }
}

// ---------------------------------------------------------------------------
// Write to us (SED-833, SED-967): the app's FounderChat, and its two sheets.
// Before Agathe has ever answered, "Write to us" opens the app's
// FeedbackSheet ("Make Wantd better."); once she has, FounderChatSheet, her
// conversation with Agathe. Apple: as on the iPhone, a ChatKey record she
// creates herself proves her to the worker's /chat/thread (the secret stays
// in this browser, only its hash travels as a name), and the 1 is the
// ChatPing read from iCloud, trusted only when Agathe wrote it. Google and
// email: the bridge's /v1/chat and /v1/chat/thread, as on Android. Her lines
// are Feedback records either way.
// ---------------------------------------------------------------------------
const CHAT_BASE = "https://wantd-reserve.wantd-reserve.workers.dev";
const CHAT_PREFIX = "wantd.founderchat.";
const CHAT_CACHE = CHAT_PREFIX + "v1";
const chatSecretKey = (o) => CHAT_PREFIX + "secret." + o;
const chatProvenKey = (o) => CHAT_PREFIX + "proven." + o;
const chat = {
  owner: null, unread: 0, hasConversation: false,
  lines: [],          // { id, fromFounder, text, at, state: "sent" | "sending" | "failed", key, asks }
  phase: "idle",      // idle, opening, ready, failed
  saidNo: false,      // she touched No and has not written yet: the field asks for her words
  paint: null,        // the open sheet's painter
};
const chatKey = (l) => l.key || l.id;
/// Agathe's last words ask for a yes and nothing came after them.
const askedYes = () => { const last = chat.lines[chat.lines.length - 1]; return last && last.fromFounder && last.asks === "yes" ? last : null; };
const lsGet = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const lsSet = (k, val) => { try { localStorage.setItem(k, val); } catch (e) {} };
const lsDel = (k) => { try { localStorage.removeItem(k); } catch (e) {} };

(function restoreChat() {
  try {
    const c = JSON.parse(lsGet(CHAT_CACHE) || "null");
    if (!c || !c.owner) return;
    chat.owner = c.owner; chat.unread = c.unread || 0; chat.hasConversation = !!c.hasConversation;
    // A line caught mid-send by a closed page did not make it.
    chat.lines = (c.lines || []).map((l) => Object.assign({}, l, { state: l.state === "sending" ? "failed" : (l.state || "sent") }));
  } catch (e) {}
})();
function saveChat() {
  if (!chat.owner) return;
  lsSet(CHAT_CACHE, JSON.stringify({ owner: chat.owner, unread: chat.unread, hasConversation: chat.hasConversation, lines: chat.lines }));
}
/// Another account in this browser starts from nothing.
function adoptChat(owner) {
  if (chat.owner === owner) return;
  if (chat.owner) { chat.lines = []; chat.unread = 0; chat.hasConversation = false; chat.phase = "idle"; }
  chat.owner = owner;
}
/// She signed out: her conversation and her key do not stay in this browser.
function forgetChatHere() {
  try { for (const k of Object.keys(localStorage)) if (k.startsWith(CHAT_PREFIX)) localStorage.removeItem(k); } catch (e) {}
  chat.owner = null; chat.lines = []; chat.unread = 0; chat.hasConversation = false; chat.phase = "idle";
  paintChatMark();
}

/// The 1 at the end of "Write to us", as in the app's menu.
function paintChatMark() {
  const mark = $("wUnread");
  if (!mark) return;
  const n = me.id && chat.owner === me.id ? chat.unread : 0;
  mark.hidden = n <= 0;
  mark.textContent = n > 99 ? "99+" : String(n);
  mark.classList.toggle("wide", n > 9);
  if (n > 0) mark.setAttribute("aria-label", W.unreadN(n)); else mark.removeAttribute("aria-label");
}

/// Written by the server key, which acts as Agathe's own user.
const isFounders = (r) => { const by = r && r.created && r.created.userRecordName; return by === FOUNDER || (me.id === FOUNDER && by === "__defaultOwner__"); };

/// One small read when her list loads and on every return: the ping, never the words.
async function chatRefresh() {
  if (!me.id || DEMO) return;
  const owner = me.id;
  adoptChat(owner);
  try {
    if (viaBridge()) {
      const r = await Bridge().chat();
      if (owner !== me.id) return;
      chat.hasConversation = r.hasConversation; chat.unread = r.unread;
    } else {
      let res;
      try { res = await db().fetchRecords([{ recordName: "chatping-" + owner }], { desiredKeys: ["recipientID", "unread"] }); }
      catch (e) { res = { records: [], errors: [e] }; }
      if (owner !== me.id) return;
      const r = res.records && res.records[0];
      if (r && r.fields) {
        if (!isFounders(r) || v(r, "recipientID") !== owner) return;
        chat.hasConversation = true; chat.unread = Math.max(0, Number(v(r, "unread")) || 0);
      } else {
        const err = res.errors && res.errors[0];
        if (!(err && err.ckErrorCode === "NOT_FOUND")) return;   // offline: the last known state stays
        chat.hasConversation = false; chat.unread = 0;
      }
    }
  } catch (e) { return; }
  saveChat();
  paintChatMark();
}

// The key: 32 random bytes, base64url without padding, and its ChatKey record.
function newChatSecret() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
async function sha256hex(s) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(d), (b) => b.toString(16).padStart(2, "0")).join("");
}
async function provenSecret(owner) {
  let secret = lsGet(chatSecretKey(owner));
  if (secret && lsGet(chatProvenKey(owner)) === "1") return secret;
  if (!secret) { secret = newChatSecret(); lsSet(chatSecretKey(owner), secret); }
  const name = "chatkey-" + await sha256hex(secret);
  let out;
  try { out = await db().saveRecords([{ recordType: "ChatKey", recordName: name, fields: { ownerID: f(owner, "STRING") } }]); }
  catch (e) { out = { hasErrors: true, errors: [e] }; }
  // Made by an earlier attempt whose answer was lost: it is ours.
  if (out.hasErrors && !out.errors.every((e) => e && (e.ckErrorCode === "CONFLICT" || /exist/i.test(e.reason || "")))) {
    throw new Error("chatkey " + out.errors.map((e) => e && (e.ckErrorCode || e.message)).join(", "));
  }
  lsSet(chatProvenKey(owner), "1");
  return secret;
}
const chatLineOf = (r) => ({ id: String(r.id), fromFounder: r.from === "founder", text: String(r.text || ""), at: Number(r.at) || 0, state: "sent", asks: r.asks || null });
async function fetchChatThread(owner, retried) {
  if (viaBridge()) return (await Bridge().chatThread()).map(chatLineOf);
  const secret = await provenSecret(owner);
  const res = await fetch(CHAT_BASE + "/chat/thread", { headers: { Authorization: "Bearer " + secret }, cache: "no-store" });
  // The key is not known (removed with an old account): a new one, once.
  if (res.status === 401 && !retried) {
    lsDel(chatProvenKey(owner)); lsDel(chatSecretKey(owner));
    return fetchChatThread(owner, true);
  }
  if (res.status !== 200) throw new Error("chat thread " + res.status);
  return ((await res.json()).lines || []).map(chatLineOf);
}

/// Reads the conversation (and clears the 1 on every device she has).
async function chatOpen() {
  const owner = me.id;
  if (!owner) return;
  adoptChat(owner);
  if (!chat.lines.length) { chat.phase = "opening"; if (chat.paint) chat.paint(); }
  try {
    if (DEMO) { chat.phase = "ready"; if (chat.paint) chat.paint(); return; }
    const fresh = await fetchChatThread(owner);
    if (owner !== me.id) return;
    const freshIDs = new Set(fresh.map((l) => l.id));
    // A line already on screen keeps its key, whatever its id became.
    const keys = new Map(chat.lines.map((l) => [l.id, chatKey(l)]));
    for (const l of fresh) { const k = keys.get(l.id); if (k && k !== l.id) l.key = k; }
    // Lines still on their way (or that failed) stay at the end.
    const local = chat.lines.filter((l) => l.state !== "sent" && !freshIDs.has(l.id));
    chat.lines = fresh.concat(local);
    chat.unread = 0;
    if (fresh.some((l) => l.fromFounder)) chat.hasConversation = true;
    chat.phase = "ready";
    saveChat();
  } catch (e) {
    console.log("conversation did not open", e);
    chat.phase = chat.lines.length ? "ready" : "failed";
  }
  paintChatMark();
  if (chat.paint) chat.paint();
}

/// A Feedback record in her name, like every word written to us: its record
/// name once it reached Agathe, null when it did not.
async function sendFeedbackNamed(text) {
  try {
    if (DEMO) { await new Promise((r) => setTimeout(r, 700)); return "feedback-" + crypto.randomUUID().toUpperCase(); }
    if (viaBridge()) { const r = await Bridge().feedback(text); return (r && r.recordName) || "feedback-sent-" + crypto.randomUUID().toUpperCase(); }
    const name = "feedback-" + crypto.randomUUID().toUpperCase();
    const out = await db().saveRecords([{ recordType: "Feedback", recordName: name,
      fields: { text: f(text, "STRING"), senderID: f(me.id || "", "STRING"), senderHandle: f((me.profile && me.profile.h) || "", "STRING"), appVersion: f("web", "STRING"), sentAt: f(Date.now(), "TIMESTAMP") } }]);
    if (out.hasErrors) throw new Error(out.errors.map((e) => e.ckErrorCode).join(", "));
    return (out.records && out.records[0] && out.records[0].recordName) || name;
  } catch (e) {
    console.log("feedback not sent", e);
    return null;
  }
}
/// Her line staged at once, then delivered.
function chatStage(text) {
  const words = String(text).trim();
  if (!words || !me.id) return null;
  adoptChat(me.id);
  const line = { id: "local-" + crypto.randomUUID().toUpperCase(), fromFounder: false, text: words, at: Date.now(), state: "sending" };
  chat.lines.push(line);
  return line;
}
async function chatDeliver(line) {
  const name = await sendFeedbackNamed(line.text);
  const l = chat.lines.find((x) => x.id === line.id);
  if (l) {
    if (name) { l.key = chatKey(l); l.id = name; l.state = "sent"; } else l.state = "failed";
  }
  saveChat();
  if (chat.paint) chat.paint();
  return !!name;
}
async function chatRetry(line) {
  const l = chat.lines.find((x) => x.id === line.id);
  if (!l || l.state !== "failed") return;
  l.state = "sending";
  if (chat.paint) chat.paint();
  await chatDeliver(l);
}

/// "Write to us": the conversation once Agathe has answered, else the page
/// to write to us.
function openWriteToUs() {
  $("wMenuBox").hidden = true;
  if (!me.id) return;
  if (chat.owner === me.id && chat.hasConversation) openChatSheet(); else openFeedbackSheet();
}

/// FeedbackSheet: "Make Wantd better.", her words, Send.
function openFeedbackSheet() {
  let sending = false;
  openSheet((panel) => {
    panel.classList.add("better");
    panel.appendChild(el("h2", "btitle", W.betterTitle));
    panel.appendChild(el("p", "bline", W.betterLine));
    const area = el("textarea", "bfield"); area.placeholder = W.writeItHere; area.maxLength = 4000; area.setAttribute("aria-label", W.writeItHere);
    panel.appendChild(area);
    const rule = el("div", "brule"); panel.appendChild(rule);
    const err = el("p", "berr", W.notThrough); err.hidden = true; panel.appendChild(err);
    panel.appendChild(el("div", "bspace"));
    const go = el("button", "bsend", W.send); go.type = "button";
    panel.appendChild(go);
    const canSend = () => !sending && area.value.trim().length >= 3;
    const update = () => { go.disabled = !canSend(); rule.classList.toggle("on", area.value.length > 0); };
    area.addEventListener("input", update);
    go.addEventListener("click", async () => {
      if (!canSend()) return;
      sending = true; err.hidden = true; go.textContent = W.sendingDots; update();
      const name = await sendFeedbackNamed(area.value.trim());
      sending = false; go.textContent = W.send;
      if (name) { closeSheet(); return; }
      err.hidden = false; update();
    });
    update();
    setTimeout(() => { if (area.isConnected) area.focus({ preventScroll: true }); }, 350);
  });
}

const SEND_ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7h9M7.6 3.1 11.5 7l-3.9 3.9"/></svg>';
/// FounderChatSheet: the wall label (Agathe, Founder of Wantd), the
/// conversation (Agathe's words light in cobalt, hers in a capsule barely
/// darker than the paper), the ready answers under a question, the field and
/// its round cobalt button.
function openChatSheet() {
  if (!me.id) return;
  adoptChat(me.id);
  chat.saidNo = false;
  const shown = new Set();
  let body, field, sendBtn, lastKey = null, poll = null;
  openSheet((panel) => {
    panel.classList.add("chat");
    const head = el("div", "chead");
    head.appendChild(el("h2", "cname", "Agathe"));
    head.appendChild(el("p", "crole", W.founderOf));
    panel.appendChild(head);
    body = el("div", "cbody"); panel.appendChild(body);
    const comp = el("div", "ccomp");
    field = el("textarea", "cfield"); field.rows = 1; field.maxLength = 4000; field.enterKeyHint = "send";
    sendBtn = el("button", "csend"); sendBtn.type = "button"; sendBtn.setAttribute("aria-label", W.send); sendBtn.innerHTML = SEND_ARROW;
    comp.append(field, sendBtn); panel.appendChild(comp);
  });
  const panel = $("wSheetPanel");
  const canSend = () => !!field.value.trim() && !!me.id;
  const grow = () => {
    field.style.height = "auto";
    const line = parseFloat(getComputedStyle(field).lineHeight) || 20;
    field.style.height = Math.min(field.scrollHeight, line * 5 + 20) + "px";
  };
  const update = () => {
    sendBtn.disabled = !canSend();
    field.placeholder = chat.saidNo ? W.tellMore : W.writeToAgathe;
    field.setAttribute("aria-label", field.placeholder);
  };
  const post = (words, clearsDraft) => {
    const line = chatStage(words);
    if (!line) return null;
    if (clearsDraft) { field.value = ""; grow(); }
    update(); paintChat();
    return chatDeliver(line);
  };
  const send = () => { if (!canSend()) return; chat.saidNo = false; post(field.value, true); };
  const readyWord = (word, action) => {
    const b = el("button", "cready", word); b.type = "button";
    b.setAttribute("aria-description", W.answersAgathe);
    b.addEventListener("click", action);
    return b;
  };
  function paintChat() {
    if (!body || !body.isConnected) return;
    const keep = body.scrollTop, wasAtFoot = body.scrollHeight - body.scrollTop - body.clientHeight < 24;
    body.replaceChildren();
    body.classList.toggle("lone", !chat.lines.length && (chat.phase === "opening" || chat.phase === "failed"));
    if (!chat.lines.length && chat.phase === "opening") { body.appendChild(el("div", "cspin")); return; }
    if (!chat.lines.length && chat.phase === "failed") {
      const box = el("div", "cfail");
      box.appendChild(el("p", null, W.chatFailed));
      const again = el("button", "cagain", W.tryAgain); again.type = "button"; again.addEventListener("click", () => chatOpen());
      box.appendChild(again); body.appendChild(box);
      return;
    }
    const list = el("div", "clines");
    let prev = null;
    for (const line of chat.lines) {
      let node;
      if (line.fromFounder) node = el("p", "cvoice", line.text);
      else {
        node = el("div", "cmine");
        node.appendChild(el("p", "ccap" + (line.state === "sending" ? " sending" : ""), line.text));
        if (line.state === "failed") {
          const r = el("button", "cretry", W.notSent); r.type = "button";
          r.addEventListener("click", () => chatRetry(line));
          node.appendChild(r);
        }
      }
      node.style.marginTop = !prev ? "0" : prev.fromFounder === line.fromFounder ? (line.fromFounder ? "8px" : "6px") : "32px";
      const k = chatKey(line);
      if (!shown.has(k)) { node.classList.add("arrive"); shown.add(k); }
      list.appendChild(node);
      prev = line;
    }
    // No, then Yes (SED-935). A Yes becomes her capsule; a No sends nothing,
    // it opens the field, which asks "Tell me more".
    if (askedYes() && !chat.saidNo) {
      const row = el("div", "creadyrow");
      row.appendChild(readyWord(W.no, () => { chat.saidNo = true; update(); paintChat(); field.focus(); }));
      row.appendChild(readyWord(W.yes, () => post(W.yes, false)));
      if (!shown.has("ready-yes")) { row.classList.add("arrive"); shown.add("ready-yes"); }
      list.appendChild(row);
    } else shown.delete("ready-yes");
    body.appendChild(list);
    const last = chat.lines.length ? chatKey(chat.lines[chat.lines.length - 1]) + (askedYes() && !chat.saidNo ? "+ready" : "") : null;
    body.scrollTop = last !== lastKey || wasAtFoot ? body.scrollHeight : keep;
    lastKey = last;
  }
  chat.paint = paintChat;
  field.addEventListener("input", () => { grow(); update(); });
  field.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(); }
  });
  // The field left with nothing written: the question stands again, both answers under it.
  field.addEventListener("blur", () => {
    if (chat.saidNo && !field.value.trim()) setTimeout(() => { if (document.activeElement !== field) { chat.saidNo = false; update(); paintChat(); } }, 150);
  });
  field.addEventListener("focus", () => { body.scrollTop = body.scrollHeight; });
  sendBtn.addEventListener("click", send);
  // The keyboard lifts the sheet; nothing enlarges it.
  const vv = window.visualViewport;
  const lift = () => {
    if (!panel.classList.contains("chat")) return;
    panel.style.bottom = !REGULAR.matches && vv ? Math.max(0, window.innerHeight - vv.height - vv.offsetTop) + "px" : "";
  };
  if (vv) { vv.addEventListener("resize", lift); vv.addEventListener("scroll", lift); }
  update(); grow(); paintChat();
  if (REGULAR.matches) field.focus({ preventScroll: true });
  // Open, the conversation reads itself again every twenty seconds.
  chatOpen();
  poll = setInterval(() => {
    if (!sheetOpen || !body.isConnected || chat.paint !== paintChat) {
      clearInterval(poll);
      if (chat.paint === paintChat) chat.paint = null;
      if (vv) { vv.removeEventListener("resize", lift); vv.removeEventListener("scroll", lift); }
      panel.style.bottom = "";
      return;
    }
    if (!document.hidden) chatOpen();
  }, 20000);
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden || !me.id || DEMO) return;
  if (chat.paint && sheetOpen) chatOpen(); else chatRefresh();
});
// A local try can lay a conversation on the sheet from the console.
if (LOCAL) window.WantdChat = { state: chat, open: openChatSheet, feedback: openFeedbackSheet, mark: paintChatMark, repaint: () => chat.paint && chat.paint() };

const enteringKey = () => "wantd.entering." + me.id;
/// She began the entrance in this browser and has not opened her list yet.
function entering() { try { return !!me.id && localStorage.getItem(enteringKey()) === "1"; } catch (e) { return false; } }
function markEntering(on) { try { if (on) localStorage.setItem(enteringKey(), "1"); else localStorage.removeItem(enteringKey()); } catch (e) {} }
/// The handle she was given here, kept in this browser: CloudKit needs a few
/// seconds to list a profile it has just accepted, and a page opened again in
/// that moment must not take her for someone new (the app's doubles of
/// 8 September). Read back by its own name, which answers at once.
const handleKey = () => "wantd.handle." + me.id;
function keptHandle() { try { return (me.id && localStorage.getItem(handleKey())) || ""; } catch (e) { return ""; } }
function keepHandle(h) { entry.handle = h; try { localStorage.setItem(handleKey(), h); } catch (e) {} }
const isPlaceholder = (h, n) => n === "You" || h === "wtd-you" || /^wtd-you\d+$/.test(h || "");

/// A handle is free, or hers already (checkHandleAvailability). A read that
/// failed is "error", never "taken" and never "free".
async function handleState(handle) {
  if (viaBridge()) {
    try {
      // Free, or hers already; her own record read back when it is hers.
      if (!(await Bridge().handleFree(handle))) return { state: "taken" };
      const meR = await Bridge().me();
      const mine = meR.profile && meR.profile.handle === handle;
      return mine ? { state: "available", record: { h: meR.profile.handle, n: meR.profile.displayName, avatarURL: meR.profile.avatarURL || null, emoji: meR.profile.avatarEmoji || null } } : { state: "available" };
    } catch (e) { return { state: "error" }; }
  }
  try {
    const res = await db().fetchRecords([{ recordName: "profile-" + handle }], { desiredKeys: ["ownerID", "handle", "displayName"] });
    const r = res.records && res.records[0];
    if (r && r.fields) return { state: v(r, "ownerID") === me.id ? "available" : "taken", record: { h: v(r, "handle"), n: v(r, "displayName"), avatarURL: null, emoji: null } };
    const err = res.errors && res.errors[0];
    return { state: err && err.ckErrorCode === "NOT_FOUND" ? "available" : "error" };
  } catch (e) {
    return { state: e && e.ckErrorCode === "NOT_FOUND" ? "available" : "error" };
  }
}
/// "wtd-" and her name, accents folded, letters and digits only; numbered,
/// then with four random characters, when someone else holds it
/// (ProfileStore.pickAvailableHandle).
function handleCore(name) {
  let c = String(name).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!c) c = "user";
  c = c.slice(0, 15);
  if (c.length < 2) c += "0";
  return c;
}
async function pickHandle(name) {
  const c = handleCore(name);
  const hex = (n) => crypto.randomUUID().replace(/-/g, "").slice(0, n).toLowerCase();
  const tries = ["wtd-" + c].concat([2, 3, 4, 5].map((n) => "wtd-" + c.slice(0, 13) + n), [0, 1, 2].map(() => "wtd-" + c.slice(0, 11) + hex(4)));
  for (const h of tries) {
    const s = (await handleState(h)).state;
    if (s === "available") return h;
    if (s === "error") throw new Error("offline");
  }
  return "wtd-" + c.slice(0, 7) + hex(8);
}
/// A plain insert the server refuses when someone got there first
/// (claimProfile): never written over another member's record.
async function claimProfile(handle, name) {
  if (viaBridge()) {
    try { await Bridge().putProfile({ handle, displayName: name }); return "available"; }
    catch (e) { return e && e.code === "handle_taken" ? "taken" : "error"; }
  }
  let res = null;
  try {
    res = await db().saveRecords([{ recordType: "Profile", recordName: "profile-" + handle,
      fields: { handle: f(handle, "STRING"), displayName: f(name, "STRING"), ownerID: f(me.id, "STRING") } }]);
  } catch (e) { res = null; }
  if (res && !res.hasErrors && res.records && res.records[0]) return "available";
  const now = await handleState(handle);
  return now.record ? now.state : "error";
}
/// Her profile, once (ensureProfile): passes are chained, never side by side,
/// and each reads before it writes, so she is never doubled.
function ensureProfile() {
  entry.chain = entry.chain.then(async () => {
    if (entry.handle || entry.preview) return true;
    const name = entry.name.trim();
    if (!name || name === "You") return false;
    try {
      let kept;
      if (viaBridge()) { const meR = await Bridge().me(); kept = meR.profile && meR.profile.handle ? { h: meR.profile.handle } : null; }
      else {
        const mine = await queryAll({ recordType: "Profile", filterBy: [{ fieldName: "ownerID", comparator: "EQUALS", fieldValue: { value: me.id } }] }, { resultsLimit: 5, desiredKeys: ["handle", "displayName"] });
        kept = mine.map((r) => ({ h: v(r, "handle"), n: v(r, "displayName") })).find((x) => x.h && !isPlaceholder(x.h, x.n));
      }
      if (kept) { keepHandle(kept.h); return true; }
      for (let i = 0; i < 3; i++) {
        const h = await pickHandle(name);
        const got = await claimProfile(h, name);
        if (got === "available") { keepHandle(h); return true; }
        if (got === "error") return false;
      }
    } catch (e) { console.log("profile not written", e); }
    return false;
  });
  return entry.chain;
}
/// Her name as she last typed it and her birthday, onto her own record.
async function writeProfileEdits() {
  const name0 = entry.name.trim();
  if (viaBridge()) {
    const body = { handle: entry.handle, displayName: name0 && name0 !== "You" ? name0 : undefined };
    if (body.displayName === undefined) body.displayName = ((await Bridge().me()).profile || {}).displayName || name0;
    if (entry.hasBirthday && entry.birthday) body.birthday = entry.birthday.getTime();
    await Bridge().putProfile(body);
    return;
  }
  const res = await db().fetchRecords([{ recordName: "profile-" + entry.handle }]);
  const r = res.records && res.records[0];
  if (!r || !r.fields || v(r, "ownerID") !== me.id) throw new Error("profile");
  const fields = {}, name = entry.name.trim();
  if (name && name !== "You" && v(r, "displayName") !== name) fields.displayName = f(name, "STRING");
  if (entry.hasBirthday && entry.birthday) fields.birthday = f(entry.birthday.getTime(), "TIMESTAMP");
  if (!Object.keys(fields).length) return;
  const out = await db().saveRecords([{ recordType: "Profile", recordName: r.recordName, recordChangeTag: r.recordChangeTag, fields }]);
  if (out.hasErrors) throw new Error(out.errors.map((e) => e.ckErrorCode).join(", "));
}
/// Day one is never empty: she follows the founder, her handle on the record
/// so the follow can name who arrived. Written once, here, and never again.
async function followFounder() {
  if (me.id === FOUNDER) return false;
  if (viaBridge()) {
    for (let i = 0; i < 3; i++) {
      try { await Bridge().follow(FOUNDER); return true; } catch (e) {}
      await new Promise((r) => setTimeout(r, 800));
    }
    return false;
  }
  const make = (named) => {
    const fields = { followerID: f(me.id, "STRING"), followedID: f(FOUNDER, "STRING"), status: f("accepted", "STRING") };
    if (named && entry.handle) fields.followerHandle = f(entry.handle, "STRING");
    return { recordType: "Follow", recordName: `follow-${me.id}-${FOUNDER}`, fields };
  };
  for (const named of [true, true, false]) {
    try { const res = await db().saveRecords([make(named)], { operationType: "forceUpdate" }); if (!res.hasErrors) return true; } catch (e) {}
    await new Promise((r) => setTimeout(r, 800));
  }
  return false;
}
/// Where she came from rides a Feedback record, in her name ("Heard: TikTok"):
/// the answer stays one of the English values, the cockpit counts by that text.
function sendHeard() {
  if (!entry.heard || entry.heardSent || entry.preview) return;
  entry.heardSent = true;
  const other = entry.other.trim();
  const answer = entry.heard === "Somewhere else" && other ? "Somewhere else: " + other : entry.heard;
  if (viaBridge()) { ensureProfile().then(() => Bridge().feedback("Heard: " + answer)).catch(() => {}); return; }
  ensureProfile().then(() => db().saveRecords([{ recordType: "Feedback", recordName: "feedback-" + crypto.randomUUID().toUpperCase(),
    fields: { text: f("Heard: " + answer, "STRING"), senderID: f(me.id, "STRING"), senderHandle: f(entry.handle || "", "STRING"), appVersion: f("web", "STRING"), sentAt: f(Date.now(), "TIMESTAMP") } }])).catch(() => {});
}

// The card's grammar: each page enters in reading order, kicker, content, acts.
function setIn(node, delay) { node.classList.add("set"); node.style.setProperty("--d", delay + "s"); return node; }
function enterPage(build, cls) {
  const root = $("wEnter");
  const page = el("div", "epage" + (cls ? " " + cls : ""));
  build(page);
  for (const old of root.querySelectorAll(".epage")) { old.classList.add("out"); setTimeout(() => old.remove(), 420); }
  root.appendChild(page);
  root.scrollTop = 0;
  requestAnimationFrame(() => requestAnimationFrame(() => page.classList.add("in")));
  return page;
}
function cardBar(title, onClick) {
  const b = el("button", "ebar", title); b.type = "button";
  b.ready = (on) => { b.classList.toggle("ready", !!on); b.disabled = !on; };
  b.ready(false);
  b.addEventListener("click", onClick);
  return b;
}
const cardSpace = (small) => el("div", "espace" + (small ? " small" : ""));

// The entrance closes by its own steps (or Sign out), nothing else.
layer($("wEnter"), $("wEnter"), { isOpen: () => !$("wEnter").hidden });
function openEntrance(preview) {
  if (entry.open) return;
  Object.assign(entry, { open: true, preview: !!preview, name: (!preview && me.profile && me.profile.n) || "", hasBirthday: false, birthday: null, heard: null, other: "", heardSent: false,
    handle: (!preview && me.profile && me.profile.h) || null, chain: Promise.resolve(true) });
  if (!preview) markEntering(true);
  closeSheet(true);
  const root = $("wEnter");
  root.innerHTML = ""; root.classList.remove("leaving"); root.hidden = false;
  holdPage(true);
  nameScreen();
}
function closeEntrance() {
  if (!entry.open) return;
  entry.open = false;
  const root = $("wEnter");
  root.hidden = true; root.innerHTML = ""; root.classList.remove("leaving");
  holdPage(false);
}

function nameScreen() {
  enterPage((page) => {
    page.appendChild(setIn(el("div", "eword", "Wantd."), 0.04));
    page.appendChild(cardSpace());
    page.appendChild(setIn(el("h1", "etitle", W.callYou), 0.12));
    page.appendChild(setIn(el("p", "eline", W.nameLine), 0.20));
    const field = setIn(el("div", "efield"), 0.26);
    const input = el("input"); input.type = "text"; input.placeholder = W.yourName; input.value = entry.name; input.maxLength = 40;
    input.autocomplete = "given-name"; input.autocapitalize = "words"; input.spellcheck = false; input.enterKeyHint = "done"; input.setAttribute("aria-label", W.yourName);
    field.appendChild(input); field.appendChild(el("div", "rule"));
    page.appendChild(field);
    page.appendChild(cardSpace());
    const go = setIn(cardBar(W.thatsMe, () => {
      entry.name = input.value.trim();
      if (!entry.name) return;
      // Written now, not after the welcome: the birthday and the question
      // that follow give this write all the time it needs.
      ensureProfile();
      birthdayScreen();
    }), 0.32);
    const sync = () => { const t = input.value.trim(); field.classList.toggle("filled", !!t); go.ready(!!t && t !== "You"); };
    input.addEventListener("input", sync);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !go.disabled) { e.preventDefault(); go.click(); } });
    sync();
    page.appendChild(go);
    // The wrong account, one tap ago: the way out of the card, back to the
    // doors (a bridge session has no other exit while the card is up).
    if (!entry.preview) {
      const out = setIn(el("button", "equiet", W.signOut), 0.40); out.type = "button";
      out.addEventListener("click", () => {
        markEntering(false);
        if (viaBridge()) { window.Account.signOut(); return; }
        const b = $("ckSignOut").querySelector(".apple-auth-button, button, [role=button], div"); if (b) b.click();
      });
      page.appendChild(out);
    }
    if (REGULAR.matches) setTimeout(() => input.focus({ preventScroll: true }), 400);
  });
}

/// Month, day and year in the order her language writes them, never past
/// today; the chosen row bright in its band, the others fading.
function dateWheels(onChange, initial) {
  const ROW = 34, today = new Date();
  const box = el("div", "ewheels");
  const start = initial instanceof Date && !isNaN(initial) && initial <= today ? initial : today;
  let y = start.getFullYear(), m = start.getMonth(), d = start.getDate();
  const years = []; for (let i = 1900; i <= today.getFullYear(); i++) years.push(i);
  const months = []; for (let i = 0; i < 12; i++) months.push(new Intl.DateTimeFormat(LOCALE, { month: "long" }).format(new Date(2021, i, 15)));
  const daysIn = (yy, mm) => new Date(yy, mm + 1, 0).getDate();
  function wheel(labels, selected, grow, label, onSelect) {
    const col = el("div", "ewheel"); col.style.flex = grow + " 1 0"; col.tabIndex = 0; col.setAttribute("role", "spinbutton"); col.setAttribute("aria-label", label);
    let current = selected, timer = null, count = 0;
    const shade = () => {
      const c = Math.max(0, Math.min(count - 1, Math.round(col.scrollTop / ROW)));
      for (let i = 0; i < count; i++) { const dist = Math.abs(i - c); col.children[i].style.opacity = dist === 0 ? "1" : dist === 1 ? "0.55" : dist === 2 ? "0.32" : "0.18"; }
      col.setAttribute("aria-valuetext", col.children[c] ? col.children[c].textContent : "");
      return c;
    };
    col.fill = (list) => {
      col.innerHTML = ""; count = list.length;
      list.forEach((t, i) => { const r = el("div", "erow", String(t)); r.addEventListener("click", () => col.scrollTo({ top: i * ROW, behavior: "smooth" })); col.appendChild(r); });
    };
    col.set = (i) => { current = i; col.scrollTop = i * ROW; shade(); };
    col.addEventListener("scroll", () => {
      const c = shade();
      clearTimeout(timer);
      timer = setTimeout(() => { if (c !== current) { current = c; onSelect(c); } }, 140);
    }, { passive: true });
    col.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      col.scrollTo({ top: Math.max(0, Math.min(count - 1, current + (e.key === "ArrowDown" ? 1 : -1))) * ROW, behavior: "smooth" });
    });
    col.fill(labels);
    return col;
  }
  let last = new Date(y, m, d, 12).getTime();
  const emit = () => {
    d = Math.min(d, daysIn(y, m));
    let chosen = new Date(y, m, d, 12);
    if (chosen > today) { chosen = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12); y = chosen.getFullYear(); m = chosen.getMonth(); d = chosen.getDate(); }
    const n = daysIn(y, m);
    if (cols.day.children.length !== n) { const list = []; for (let i = 1; i <= n; i++) list.push(i); cols.day.fill(list); }
    cols.year.set(years.indexOf(y)); cols.month.set(m); cols.day.set(d - 1);
    if (chosen.getTime() === last) return;
    last = chosen.getTime();
    onChange(chosen);
  };
  const dayList = []; for (let i = 1; i <= daysIn(y, m); i++) dayList.push(i);
  const cols = {
    month: wheel(months, m, 1.6, "month", (i) => { m = i; emit(); }),
    day: wheel(dayList, d - 1, 0.8, "day", (i) => { d = i + 1; emit(); }),
    year: wheel(years, years.indexOf(y), 1, "year", (i) => { y = years[i]; emit(); }),
  };
  let order = ["month", "day", "year"];
  try {
    const parts = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "long", year: "numeric" }).formatToParts(today).map((p) => p.type).filter((t) => t === "day" || t === "month" || t === "year");
    if (parts.length === 3) order = parts;
  } catch (e) {}
  for (const k of order) box.appendChild(cols[k]);
  // Seated by the page once it stands in the document and has a size to scroll in.
  box.seat = () => { cols.year.set(years.indexOf(y)); cols.month.set(m); cols.day.set(d - 1); };
  return box;
}

function birthdayScreen() {
  let wheels = null;
  enterPage((page) => {
    page.appendChild(setIn(el("div", "eword", "Wantd."), 0.04));
    page.appendChild(cardSpace());
    page.appendChild(setIn(el("h1", "etitle", W.spoilTitle), 0.12));
    page.appendChild(setIn(el("p", "eline", W.spoilLine), 0.20));
    const add = cardBar(W.addBirthday, () => madeForScreen());
    wheels = dateWheels((date) => { entry.birthday = date; entry.hasBirthday = true; add.ready(true); });
    page.appendChild(setIn(wheels, 0.26));
    page.appendChild(cardSpace());
    page.appendChild(setIn(add, 0.32));
    // A birthday cannot be required: the door does not wait for it, and
    // walking past leaves her profile's birthday empty.
    const skip = setIn(el("button", "equiet", W.notNow), 0.38); skip.type = "button";
    skip.addEventListener("click", () => { entry.hasBirthday = false; entry.birthday = null; madeForScreen(); });
    page.appendChild(skip);
  });
  wheels.seat();
}

/// Whose pieces her feed shows (SED-1011 in the app, SED-1024 here), asked
/// once between her birthday and where she came from, as the app's
/// madeForScreen: Women, Men or Everyone. Kept on this browser at Continue
/// (the feed page's setMadeFor); the feed then says it in a word beside its
/// loupe, where it is changed. A local preview writes nothing.
function madeForScreen() {
  let choice = null;
  enterPage((page) => {
    page.appendChild(setIn(el("div", "eword", "Wantd."), 0.04));
    page.appendChild(cardSpace(true));
    page.appendChild(setIn(el("h1", "etitle", T.madeForAsk), 0.12));
    page.appendChild(setIn(el("p", "eline", W.madeForLine), 0.20));
    const list = setIn(el("div", "eheard"), 0.26);
    const next = cardBar(W.cont, () => {
      if (choice === null) return;
      if (!entry.preview) setMadeFor(choice);
      next.ready(false); next.classList.add("ready");
      loveScreen(choice);
    });
    for (const [value, key] of MADE_FOR) {
      const b = el("button", null, T[key]); b.type = "button";
      b.addEventListener("click", () => {
        choice = value;
        for (const x of list.children) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b ? "true" : "false"); }
        next.ready(true);
        StartPicks.wallOf(value || "e");   // the next page's photos, ahead of her
      });
      list.appendChild(b);
    }
    page.appendChild(list);
    page.appendChild(cardSpace(true));
    page.appendChild(setIn(next, 0.32));
  });
}

/// What she loves (SED-1139, Agathe 25/12/2026: "Oui, piste 1"): three photos
/// or more of real pieces, right after whose pieces she wants to see. Without
/// the photos (no network, the worker down) the page is passed, and the feed
/// asks her another day, as a member already in.
async function loveScreen(side) {
  const photos = await Promise.race([StartPicks.wallOf(side || "e"), new Promise((r) => setTimeout(r, 4000))]);
  if (!entry.open) return;
  if (!photos) { heardScreen(); return; }
  enterPage((page) => StartPicks.build(page, { photos, act: W.cont, done: (marks) => {
    if (!entry.preview) { StartPicks.keep(me.id, marks); StartPicks.tell(ratingProof); window.startAtDoor(); }
    heardScreen();
  } }), "love");
}

function heardScreen() {
  enterPage((page) => {
    page.appendChild(setIn(el("div", "eword", "Wantd."), 0.04));
    page.appendChild(cardSpace(true));
    page.appendChild(setIn(el("h1", "etitle", W.heardTitle), 0.12));
    page.appendChild(setIn(el("p", "eline", W.heardLine), 0.20));
    const list = setIn(el("div", "eheard"), 0.26);
    const where = el("input", "ewhere"); where.type = "text"; where.placeholder = W.where; where.maxLength = 120; where.hidden = true; where.autocomplete = "off"; where.setAttribute("aria-label", W.where);
    where.addEventListener("input", () => { entry.other = where.value; });
    const go = cardBar(W.cont, () => { sendHeard(); readyScreen(); });
    for (const source of HEARD) {
      // TikTok, Instagram, Pinterest, Snapchat, YouTube, X, Google, ChatGPT:
      // names, never translated. Each answer with its mark (Agathe, 15 Dec
      // 2026: "qu'il y ait les logos"), one ink with the text.
      const b = el("button"); b.type = "button";
      b.innerHTML = HEARD_MARKS[source];
      b.appendChild(el("span", null, ({ "Family and friends": W.heardFamily, "App Store": W.heardStore, "Somewhere else": W.heardElse })[source] || source));
      b.addEventListener("click", () => {
        entry.heard = source;
        for (const x of list.children) x.classList.toggle("on", x === b);
        where.hidden = source !== "Somewhere else";
        if (where.hidden) { where.value = ""; entry.other = ""; } else where.focus({ preventScroll: true });
        go.ready(true);
      });
      list.appendChild(b);
    }
    page.appendChild(list);
    page.appendChild(where);
    page.appendChild(cardSpace(true));
    page.appendChild(setIn(go, 0.32));
  });
}

function readyScreen() {
  const page = enterPage((page) => {
    page.appendChild(cardSpace());
    const w = el("div", "ewelcome");
    w.appendChild(el("div", "to", W.welcomeTo));
    w.appendChild(el("div", "mark", "Wantd."));
    page.appendChild(w);
    page.appendChild(cardSpace());
    const err = el("div", "eerror"); err.hidden = true; err.setAttribute("role", "alert"); page.appendChild(err);
    const open = cardBar(W.openMyList, async () => {
      open.ready(false); open.classList.add("ready"); err.hidden = true;
      if (!entry.preview) {
        open.textContent = W.oneMoment;
        let ok = await ensureProfile();
        if (!ok) ok = await ensureProfile();
        if (ok) { try { await writeProfileEdits(); } catch (e) { ok = false; } }
        if (!ok) { open.textContent = W.openMyList; err.textContent = W.connIssue; err.hidden = false; open.ready(true); return; }
        const followed = await followFounder();
        me.profile = Object.assign({ fr: 0, avatarURL: null, emoji: null }, me.profile || {}, { h: entry.handle, n: entry.name.trim(), fg: followed ? 1 : 0 });
        me.newcomer = false;
        markEntering(false);
      }
      // Into the app: the card grows away and her list is there.
      $("wEnter").classList.add("leaving");
      setTimeout(() => {
        const preview = entry.preview;
        closeEntrance();
        if (preview) return;
        if ($("wishes").hidden) go({ tab: "wishes" }); else paint();
        if (window.Friends) window.Friends.onAuth();
        askNextShare();
      }, 560);
    });
    open.ready(true);
    page.appendChild(open);
  }, "ready");
  // Sleeps, as the app: her welcome, the wordmark's ink, then the bar.
  setTimeout(() => page.classList.add("a1"), 300);
  setTimeout(() => page.classList.add("a2"), 900);
  setTimeout(() => page.classList.add("a3"), 2200);
}

// ---------------------------------------------------------------------------
// Sign in, sign out: CloudKit draws Apple's buttons into #ckSignIn and
// #ckSignOut; the identity is the iPhone's.
// ---------------------------------------------------------------------------
/// Whether this browser has said who she is yet (iCloud or the bridge). Until
/// then the tab shows neither her list nor the door: a member saw the sign-in
/// page flash at every refresh (Agathe, 24/11/2026: "c pas ok").
let authKnown = false;
function signedIn(identity) {
  authKnown = true;
  const was = me.id;
  me.id = identity && identity.userRecordName;
  me.via = me.id ? (identity.via === "bridge" ? "bridge" : "ck") : null;
  me.loaded = false; me.items = []; me.lists = []; me.listOrder = []; me.extras = {}; me.profile = null; me.pending = []; me.words = new Map(); me.asking = false; me.newcomer = false; me.santa = []; me.pledges = []; followed = { me: "", people: null }; saidYes.clear(); listSaidAt.clear();
  me.fromSnapshot = false;
  if (me.id) restoreSnapshot();
  else if (was) { dropSnapshots(); forgetChatHere(); }
  if (was && was !== me.id) StartPicks.forget();   // she signed out: nothing of hers stays here
  if (!entry.preview) closeEntrance();
  paint();
  paintChatMark();
  if (window.riverRefresh) window.riverRefresh();
  if (me.id) load();
  // Signed out: her circle does not stay in this browser for the next person.
  else { try { localStorage.removeItem("wantd.circle.v1"); } catch (e) {} }
  if (window.wantdBlocks) window.wantdBlocks.drop();
  if (window.Friends) window.Friends.onAuth();
}
/// The bridge's session as the page's identity, when she came in by Google
/// or email; it wins over a CloudKit session left in this browser.
const bridgeIdentity = () => { const a = window.Account && window.Account.identity(); return a ? { userRecordName: a.id, via: "bridge" } : null; };
function watchAuth() {
  if (DEMO) { signedIn({ userRecordName: FOUNDER }); return; }
  let ck = null;
  window.Account.onChange(() => { const b = bridgeIdentity(); if (b) signedIn(b); else if (me.via === "bridge" || !me.id) signedIn(ck); });
  // iCloud that never answers still leaves the door within reach.
  setTimeout(() => { if (!authKnown) { authKnown = true; paint(); } }, 4000);
  // A bridge session is hers at once, without waiting for CloudKit JS.
  const b0 = bridgeIdentity();
  if (b0) signedIn(b0);
  const tick = () => {
    const a = window.wantdAuth;
    if (!a || !a.ready) { setTimeout(tick, 200); return; }
    ck = a.identity;
    if (!bridgeIdentity()) signedIn(ck);
    const c = container();
    if (!c) return;
    const loop = () => {
      c.whenUserSignsIn().then((id) => { ck = id; if (!bridgeIdentity()) signedIn(id); loop2(); }).catch(() => {});
    };
    const loop2 = () => { c.whenUserSignsOut().then(() => { ck = null; if (me.via === "ck") signedIn(null); loop(); }).catch(() => {}); };
    if (a.identity) loop2(); else loop();
  };
  tick();
}

// ---------------------------------------------------------------------------
// The doors, as everyone knows them (the Android sheet Agathe validated on
// 9 November 2026): Apple's black button with its logo, Google's own, the
// email one with an envelope, under "Your wishlist, on every device."
// ---------------------------------------------------------------------------
const APPLE_LOGO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>';
const GOOGLE_G = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
const MAIL_ICON = '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="4.5" width="16" height="11" rx="2"/><path d="M2.5 6l7.5 5.5L17.5 6"/></svg>';
/// The door of a tab: built once per host, the same three ways in.
function buildDoor(host) {
  host.innerHTML = "";
  host.appendChild(el("h2", "doortitle", W.everyDevice));
  const ways = el("div", "ways");
  const apple = el("button", "way apple"); apple.type = "button"; apple.innerHTML = APPLE_LOGO; apple.appendChild(el("span", null, W.withApple));
  apple.addEventListener("click", () => { const b = $("ckSignIn").querySelector(".apple-auth-button, button, [role=button], div"); if (b) b.click(); });
  ways.appendChild(apple);
  // Google's: the same pill as the others, the official "G", and Google's
  // own button laid over it, unseen, so the click is Google's.
  const google = el("div", "way plain google"); google.innerHTML = GOOGLE_G; google.appendChild(el("span", null, W.withGoogle));
  const gsi = el("div", "gsi"); google.appendChild(gsi);
  ways.appendChild(google);
  const mail = el("button", "way plain"); mail.type = "button"; mail.innerHTML = MAIL_ICON; mail.appendChild(el("span", null, W.withEmail));
  mail.addEventListener("click", () => openEmailDoor());
  ways.appendChild(mail);
  const note = el("p", "doornote"); note.hidden = true; note.setAttribute("role", "alert"); ways.appendChild(note);
  host.appendChild(ways);
  // The two legal texts, one quiet line under the doors (the app shows them
  // on the profile, where a visitor never goes).
  const legal = el("p", "doorlegal");
  const pv = el("button", null, W.privacy); pv.type = "button"; pv.addEventListener("click", () => openLegal("privacy"));
  const tm = el("button", null, W.terms); tm.type = "button"; tm.addEventListener("click", () => openLegal("terms"));
  legal.appendChild(pv); legal.appendChild(el("span", "wdot", "·")); legal.appendChild(tm);
  host.appendChild(legal);
  google.classList.add("waiting");
  if (!DEMO) window.Account.googleButton(gsi, (err) => { note.hidden = !err; if (err) note.textContent = err && err.code === "unreachable" ? W.unreachable : W.googleFailed; }).then(() => google.classList.remove("waiting")).catch(() => {});
}

/// A legal text, as the app's LegalDocumentView: its title, its date, its
/// paragraphs, in English as the app keeps them. The texts come in a file of
/// their own the first time one is opened.
let legalLoading = null;
function loadLegal() {
  if (window.WANTD_LEGAL) return Promise.resolve(window.WANTD_LEGAL);
  if (!legalLoading) legalLoading = new Promise((resolve, reject) => {
    const sc = document.createElement("script"); sc.src = "/feed/legal.js?v=1"; sc.async = true;
    sc.onload = () => resolve(window.WANTD_LEGAL); sc.onerror = () => { legalLoading = null; reject(new Error("legal")); };
    document.head.appendChild(sc);
  });
  return legalLoading;
}
function openLegal(which) {
  openSheet((panel) => {
    const head = el("div", "whead left"); head.appendChild(el("h2", "wtitle", which === "privacy" ? W.privacy : W.terms)); panel.appendChild(head);
    const box = el("div", "wlegal"); panel.appendChild(box);
    loadLegal().then((L) => {
      const doc = L[which];
      box.appendChild(el("p", "wlegaldate", doc.updated));
      for (const para of doc.body.split("\n\n")) { const pEl = el("p", null, para); box.appendChild(pEl); }
      if (which === "terms") box.appendChild(el("p", "wlegalnote", W.commission));
    }).catch(() => { box.appendChild(el("p", null, W.unreachable)); });
    $("wMenuBox").hidden = true;
  });
}

// Her email, then the code (the Android screens of SED-948), on the same
// cobalt card as the entrance; a right code opens her session and the page
// takes it from there (a member straight in, someone new to the entrance).
const looksLikeEmail = (t) => t.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t);
function openEmailDoor() {
  if (entry.open) return;
  Object.assign(entry, { open: true, preview: false, email: "" });
  closeSheet(true);
  const root = $("wEnter");
  root.innerHTML = ""; root.classList.remove("leaving"); root.hidden = false;
  holdPage(true);
  emailScreen();
}
function leaveDoor() { closeEntrance(); }
function emailScreen(error) {
  enterPage((page) => {
    page.appendChild(setIn(el("div", "eword", "Wantd."), 0.04));
    page.appendChild(cardSpace());
    page.appendChild(setIn(el("h1", "etitle", W.yourEmail), 0.12));
    page.appendChild(setIn(el("p", "eline", W.emailLine), 0.20));
    const field = setIn(el("div", "efield"), 0.26);
    const input = el("input"); input.type = "email"; input.placeholder = W.emailPrompt; input.value = entry.email || ""; input.maxLength = 200;
    input.autocomplete = "email"; input.autocapitalize = "none"; input.spellcheck = false; input.inputMode = "email"; input.enterKeyHint = "send"; input.setAttribute("aria-label", W.yourEmail);
    field.appendChild(input); field.appendChild(el("div", "rule"));
    page.appendChild(field);
    const err = el("div", "eerror"); err.hidden = !error; err.textContent = error || ""; err.setAttribute("role", "alert"); err.style.marginTop = "18px"; page.appendChild(err);
    page.appendChild(cardSpace());
    let busy = false;
    const go = setIn(cardBar(W.sendCode, async () => {
      const t = input.value.trim();
      if (busy || !looksLikeEmail(t)) return;
      busy = true; go.textContent = W.oneMoment; go.ready(false); go.classList.add("ready"); err.hidden = true;
      try {
        entry.email = t;
        await window.Account.requestCode(t);
        codeScreen();
      } catch (e) {
        busy = false; go.textContent = W.sendCode; go.ready(true);
        err.textContent = e && e.status === 429 ? W.tooMany : e && e.code === "email" ? W.emailBad : W.unreachable; err.hidden = false;
      }
    }), 0.32);
    const sync = () => { const t = input.value.trim(); field.classList.toggle("filled", !!t); go.ready(!busy && looksLikeEmail(t)); };
    input.addEventListener("input", sync);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !go.disabled) { e.preventDefault(); go.click(); } });
    sync();
    page.appendChild(go);
    const back = setIn(el("button", "equiet", W.back), 0.38); back.type = "button"; back.addEventListener("click", leaveDoor); page.appendChild(back);
    if (REGULAR.matches) setTimeout(() => input.focus({ preventScroll: true }), 400);
  });
}
function codeScreen() {
  enterPage((page) => {
    page.appendChild(setIn(el("div", "eword", "Wantd."), 0.04));
    page.appendChild(cardSpace());
    page.appendChild(setIn(el("h1", "etitle", W.inbox), 0.12));
    page.appendChild(setIn(el("p", "eline", W.codeLine(entry.email)), 0.20));
    const field = setIn(el("div", "efield"), 0.26);
    const input = el("input"); input.type = "text"; input.placeholder = W.codePrompt; input.maxLength = 6; input.className = "ecode";
    input.autocomplete = "one-time-code"; input.inputMode = "numeric"; input.pattern = "[0-9]*"; input.setAttribute("aria-label", W.codePrompt);
    field.appendChild(input); field.appendChild(el("div", "rule"));
    page.appendChild(field);
    const err = el("div", "eerror"); err.hidden = true; err.setAttribute("role", "alert"); err.style.marginTop = "18px"; page.appendChild(err);
    page.appendChild(cardSpace());
    let busy = false;
    // Six digits typed: checked at once, nothing to press.
    const verify = async () => {
      const code = input.value.replace(/\D/g, "");
      if (busy || code.length !== 6) return;
      busy = true; err.hidden = true; again.textContent = W.oneMoment;
      try {
        await window.Account.verifyCode(entry.email, code);
        // Her session is open: the page signs her in (watchAuth), the card goes.
        leaveDoor();
      } catch (e) {
        busy = false; again.textContent = W.codeAgain;
        err.textContent = e && e.detail === "code_expired" ? W.codeExpired : e && e.detail === "code_wrong" ? W.codeWrong : e && e.code === "unreachable" ? W.unreachable : W.codeWrong;
        err.hidden = false; input.value = ""; input.focus();
      }
    };
    input.addEventListener("input", () => { input.value = input.value.replace(/\D/g, "").slice(0, 6); field.classList.toggle("filled", !!input.value); if (input.value.length === 6) verify(); });
    const words = setIn(el("div", "ewords"), 0.32);
    const again = el("button", "equiet"); again.type = "button"; again.textContent = W.codeAgain;
    again.addEventListener("click", async () => {
      if (busy) return;
      busy = true; again.textContent = W.oneMoment; err.hidden = true;
      try { await window.Account.requestCode(entry.email); } catch (e) { err.textContent = e && e.status === 429 ? W.tooMany : W.unreachable; err.hidden = false; }
      busy = false; again.textContent = W.codeAgain;
    });
    const other = el("button", "equiet"); other.type = "button"; other.textContent = W.otherEmail; other.addEventListener("click", () => emailScreen());
    words.appendChild(again); words.appendChild(other);
    page.appendChild(words);
    setTimeout(() => input.focus({ preventScroll: true }), 400);
  });
}

// ---------------------------------------------------------------------------
// The door from the feed page.
// ---------------------------------------------------------------------------
let wired = false;
// ---------------------------------------------------------------------------
// Stars under a piece (SED-864, Agathe 11 December 2026, as on the iPhone):
// five small stars under the price, nothing more. Touched by whoever may
// rate (another member's piece, or her own once Granted), they open the
// question on the star touched; "Yes, I have it" sends. Rating puts nothing
// on her list: it is her word, proven only as hers. The average shows
// beside them from three ratings.
// ---------------------------------------------------------------------------
const RATINGS_URL = CHAT_BASE + "/ratings";
const ratingMineKey = (o) => "wantd.ratings.mine." + o;
function ratingMine(u) {
  if (!me.id) return 0;
  try { return Number((JSON.parse(lsGet(ratingMineKey(me.id)) || "{}"))[urlKey(u)]) || 0; } catch (e) { return 0; }
}
function rememberRating(u, stars) {
  let t = {}; try { t = JSON.parse(lsGet(ratingMineKey(me.id)) || "{}"); } catch (e) {}
  t[urlKey(u)] = stars; lsSet(ratingMineKey(me.id), JSON.stringify(t));
}
async function ratingProof() {
  if (viaBridge()) return window.Account.session();
  return provenSecret(me.id);
}
const STAR_PATH = "M12 2.6l2.85 6.05 6.6.78-4.88 4.5 1.3 6.52L12 17.2l-5.87 3.25 1.3-6.52-4.88-4.5 6.6-.78z";
function starIcon(on, size) {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("width", size); s.setAttribute("height", size);
  s.innerHTML = `<path d="${STAR_PATH}" stroke-width="1.4" stroke-linejoin="round"/>`;
  s.classList.add("rstar"); if (on) s.classList.add("on");
  return s;
}
const wholeStars = (v) => Math.floor(v) + (v - Math.floor(v) >= 0.75 ? 1 : 0);
/// The row under the price; null when there is nothing to show.
function ratingRow(it) {
  if (!it.u || DEMO) return null;
  const mine = !!me.id && it.o === me.id;
  const canRate = !!me.id && (!mine || isHad(it));
  const row = el("div", "rating");
  let summary = null;
  const paintRow = () => {
    row.innerHTML = "";
    const avg = summary && typeof summary.avg === "number" ? summary.avg : null;
    if (!canRate && avg == null) { row.hidden = true; return; }
    row.hidden = false;
    const shown = avg != null ? avg : ratingMine(it.u);
    const stars = el("span", "rstars");
    for (let i = 1; i <= 5; i++) {
      const on = i <= wholeStars(shown);
      if (canRate) {
        const b = el("button", "rtap"); b.type = "button"; b.setAttribute("aria-label", W.rateStar(i));
        b.appendChild(starIcon(on, 14));
        b.addEventListener("click", () => askRating(it, i, (s) => { summary = s; paintRow(); }));
        stars.appendChild(b);
      } else { const sp = el("span", "rtap still"); sp.appendChild(starIcon(on, 14)); stars.appendChild(sp); }
    }
    row.appendChild(stars);
    if (avg != null) {
      const facts = el("span", "rfacts");
      facts.appendChild(el("span", "ravg num", avg.toLocaleString(LOCALE, { minimumFractionDigits: 1, maximumFractionDigits: 1 })));
      facts.appendChild(el("span", "rwho", "· " + W.rateWho(summary.n)));
      row.appendChild(facts);
    }
  };
  paintRow();
  fetch(RATINGS_URL + "?u=" + encodeURIComponent(it.u)).then((r) => r.ok ? r.json() : null).then((s) => { if (s) { summary = s; paintRow(); } }).catch(() => {});
  return row;
}
function askRating(it, first, done) {
  let chosen = first;
  openSheet((panel) => {
    panel.appendChild(el("h2", "rask", W.rateAsk));
    panel.appendChild(el("p", "ronly", W.rateOnly));
    const big = el("div", "rbig");
    const paintBig = () => {
      big.innerHTML = "";
      for (let i = 1; i <= 5; i++) {
        const b = el("button", "rtap big"); b.type = "button"; b.setAttribute("aria-label", W.rateStar(i));
        b.appendChild(starIcon(i <= chosen, 36));
        b.addEventListener("click", () => { chosen = i; paintBig(); });
        big.appendChild(b);
      }
    };
    paintBig(); panel.appendChild(big);
    const hint = el("div", "rhint"); hint.appendChild(el("span", null, W.rateLow)); hint.appendChild(el("span", null, W.rateHigh)); panel.appendChild(hint);
    const foot = el("div", "wfoot"); panel.appendChild(foot);
    const err = el("div", "wnote");
    const send = bar(W.rateYes, async () => {
      send.disabled = true;
      try {
        const proof = await ratingProof();
        const r = await fetch(RATINGS_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ proof, u: it.u, stars: chosen }) });
        const j = await r.json().catch(() => null);
        if (!r.ok || !j || !j.ok) throw new Error((j && j.error) || ("http " + r.status));
        rememberRating(it.u, chosen);
        closeSheet();
        done({ n: j.n, avg: j.avg });
      } catch (e) { err.textContent = W.rateFailed; console.log("rating", e); send.disabled = false; }
    });
    foot.appendChild(send);
    const later = quietLine(W.notNow, () => closeSheet(), true); later.classList.add("rlater"); foot.appendChild(later);
    foot.appendChild(err);
  }, { close: false });
}

window.Wishes = {
  sheetPop, sheetSettling, sheetIsOpen: () => !!sheetOpen,
  ratingRow,
  /// The feed's word changed: her profile keeps it (SED-1029).
  keepMadeFor: (raw) => { if (me.loaded && !DEMO && !me.newcomer) writeProfileSide(SIDE_WORDS[raw === "w" || raw === "m" ? raw : ""]); },
  // A list her own link named opens on its tab (Agathe, 2026-11-20).
  enter(listID) {
    if (listID) pendingListID = String(listID).toUpperCase();
    if (!wired) { wired = true; wireControls(); wireReorder(); watchAuth(); }
    paint();
  },
  // The Friends tab needs the same member: signed in here, once, for both.
  wake() { if (!wired) { wired = true; wireControls(); wireReorder(); watchAuth(); } },
  ownActions, originLine,
  isMine: (it) => !!me.id && it.o === me.id && !DEMO,
  // Her own piece that nobody else sees (SED-1157, Agathe 2 January 2027):
  // every list holding it is one only she sees, known here, kept alone.
  onlyMe: (it) => {
    if (DEMO || !me.id || it.o !== me.id) return false;
    const ids = it.l || [];
    return ids.length > 0 && ids.every((id) => {
      const l = me.lists.find((x) => x.id === id);
      return !!l && l.isPrivate && !l.friendsOnly && !(l.memberIDs || []).length && (!l.creatorID || l.creatorID === me.id);
    });
  },
  setMostWanted,
  findMine: (id) => me.items.find((it) => it.id === id) || null,
  /// The links of her latest pieces, for the lane of her feed (SED-1139),
  /// and what the worker knows her by.
  latestLinks: (n) => (me.loaded ? me.items.filter((it) => it.u).sort((a, b) => (b.at || 0) - (a.at || 0)).slice(0, n).map((it) => it.u) : null),
  proof: ratingProof,
  found, wantedCount,
  myHandle: () => (me.id && me.profile && me.profile.h) || "",
  /// The products she already has, by their link: the river leaves them out.
  myKeys: () => (me.loaded ? new Set(me.items.filter((it) => it.u).map((it) => urlKey(it.u))) : null),
  /// Any piece of the public base, by its id: a shared link outside the
  /// loaded river. Through the bridge for a member born there; iCloud's
  /// public base otherwise, signed in or not.
  async readPiece(id) {
    if (viaBridge()) return Bridge().item(id).catch(() => null);
    if (!container()) return null;
    const res = await db().fetchRecords([{ recordName: String(id).toUpperCase() }], { desiredKeys: ITEM_FIELDS });
    const r = res.records && res.records[0];
    return r && r.fields ? itemFromRecord(r) : null;
  },
  kit: { shareLine, el, $, f, bar, quietLine, labeled, textInput, capsuleField, openSheet, closeSheet, budgetSheet, paintTotal, queryAll, db, me: () => me, W, DEMO, viaBridge, buildDoor,
         listFromRecord, itemFromRecord, itemsInList, makeWallWith, viewsInto, viewColumns, moodWall, occasionLine, lockIcon, peopleIcon, saveCopy, deletePiece, alert: alertBox, avatar: avatarNode },
};
REGULAR.addEventListener("change", () => { if (me.id) paint(); });
// A local try walks the entrance without writing anything (the app's
// --preview-onboarding): /feed/?tab=wishes&preview=enter
if (LOCAL && new URLSearchParams(location.search).get("preview") === "enter") openEntrance(true);
if (LOCAL && new URLSearchParams(location.search).get("preview") === "profile") setTimeout(() => openProfileSheet(true), 400);
// The page may have opened on this tab before this script was read.
if (!document.getElementById("wishes").hidden) window.Wishes.enter();
})();
