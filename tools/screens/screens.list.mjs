// Every screen the run photographs, and how it is reached: the page it starts
// from, the member's state (signed in or not, the fixtures' options), the
// taps that open it, and what must be on screen before the picture.
//
// `sites` names the places in the code that present the screen (see
// inventory.mjs): "<file>#<function>" for a call of one of the blocks inside
// that function, ":<n>" for its n-th call of a block there; `roots` the
// surfaces of the markup it shows (a .layer, a .pop). A presentation site
// must be claimed here or explained in NOT_COVERED: guard.mjs fails
// otherwise, so a new sheet cannot ship without its pictures.
//
// `sizes` keeps a screen to some sizes, `gap` says what its pictures show
// that is known to be wrong or missing. Taps never rely on words (the run
// goes through three languages): ids, classes and positions only.

const SHEET = "#wSheet.in";
const PIECE = "#piece.in";
const ALERT = "#wAlert:not([hidden])";
const ENTER = "#wEnter:not([hidden]) .epage.in";

/// Her own piece open on the Wishlist (the first card), then the n-th line
/// under it: 1 Edit, 2 Lists, 3 Share, 4 Wish granted, 5 Delete.
const ownPiece = async (h) => { await h.click("#wWall .card .photo"); await h.wait(PIECE); };
const ownLine = (n) => async (h) => { await ownPiece(h); await h.click(`#pieceBody .acts > .wline:nth-of-type(${n})`); };
/// Mila's page, then one of her pieces (by its place on her wall).
const visit = "/feed/?tab=friends&u=wtd-mila";
/// Her pieces (fixtures.mjs visitPage): 1 free, 2 reserved by someone, 3 a
/// group gift, 4 reserved by Claire, 5 free, 6 a product Claire wants too.
const visitPiece = (n) => async (h) => { await h.click(`#vWall .card[data-id="V0001-A${n}"] .photo`); await h.wait(PIECE); };
const menu = async (h) => { await h.click("#wMenu"); await h.wait("#wMenuBox:not([hidden])"); };
/// The entrance, walked as a newcomer would (?preview=enter writes nothing).
const ENTRANCE = "/feed/?tab=wishes&preview=enter";
const throughName = async (h) => { await h.wait(ENTER); await h.fill("#wEnter .epage.in .efield input", "Claire"); await h.click("#wEnter .epage.in .ebar.ready"); await h.waitGone("#wEnter .epage.out"); };
const throughBirthday = async (h) => { await throughName(h); await h.click("#wEnter .epage.in .equiet"); await h.waitGone("#wEnter .epage.out"); };
const toLove = async (h) => { await throughBirthday(h); await h.click("#wEnter .epage.in .eheard button"); await h.click("#wEnter .epage.in .ebar.ready"); await h.wait("#wEnter .epage.love.in"); await h.waitGone("#wEnter .epage.out"); };
/// The photos she touches, by their place on the first row and the second.
const touch = (root, ...at) => async (h) => { for (const [c, r] of at) await h.click(`${root} .lwall > div:nth-child(${c}) .lphoto:nth-child(${r})`); };
const throughMadeFor = async (h) => { await toLove(h); await touch("#wEnter", [1, 1], [2, 1], [3, 2])(h); await h.click("#wEnter .lgo:not(:disabled)"); await h.wait("#wEnter .epage.in:not(.love)"); await h.waitGone("#wEnter .epage.out"); };

/// The presentation sites no screen photographs, and why.
const NATIVE = "A native select menu: the operating system draws its list outside the page, so no page screenshot can show it (its closed control is in the pictures of its screen).";
export const NOT_COVERED = {
  "select#wSort": NATIVE,
  "select#wGrid": NATIVE,
  "select#vSort": NATIVE,
  "select#vGrid": NATIVE,
  "santa.js#failed": "Shown only when the server cannot be asked for her name three times in a row; the fixtures always answer.",
  "santa.js#told": "Shown only when a guest's address refused Wantd's email; the same alert as Delete a circle.",
  "wishes.js#currencySelect": NATIVE,
  "wishes.js#openProfileSheet:2": NATIVE,
  "friends.js#removeShare": "Shown only when withdrawing a share of a group gift fails on the server; the fixtures never fail a write.",
};

export const SCREENS = [
  // ---- Pages.
  { screen: "feed", title: "Feed", kind: "page", start: "/feed/", ready: "#riverWall .card" },
  { screen: "feed-search-open", title: "Feed, the field open, nothing typed", kind: "page", start: "/feed/", ready: "#riverWall .card", open: async (h) => { await h.click("#searchToggle"); await h.page.waitForTimeout(700); } },
  { screen: "feed-search", title: "Feed, search open", kind: "page", start: "/feed/", ready: "#riverWall .card", open: async (h) => { await h.click("#searchToggle"); await Promise.all([h.page.waitForResponse((r) => r.url().includes("/__api/search")), h.fill("#q", "coat")]); await h.page.waitForTimeout(300); await h.wait("#huntWall .card"); } },
  { screen: "wishlist-search", title: "Wishlist, search in her lists", kind: "page", start: "/feed/?tab=wishes", ready: "#wWall .card", open: async (h) => { await h.click("#searchToggle"); await h.fill("#q", "le"); await h.wait("#huntWall .card"); await h.page.waitForTimeout(500); } },
  { screen: "store", title: "A shop's page", kind: "page", start: "/feed/?store=arket.com", ready: "#storeWall .card" },
  { screen: "wishlist", title: "Wishlist", kind: "page", start: "/feed/?tab=wishes", ready: "#wWall .card" },
  { screen: "wishlist-door", title: "Wishlist, signed out (the doors)", kind: "page", signedIn: false, start: "/feed/?tab=wishes&bridge", ready: "#wDoor:not([hidden]) .way" },
  { screen: "friends", title: "Friends", kind: "page", start: "/feed/?tab=friends", ready: "#fPeople .fcard" },
  { screen: "friend-page", title: "A friend's page", kind: "page", start: visit, ready: "#vWall .card" },
  { screen: "followers", title: "Followers and following", kind: "page", start: "/feed/?tab=followers", ready: "#flList .flrow" },
  { screen: "activity", title: "Activity", kind: "page", start: "/feed/?tab=activity", ready: "#acList .acrow" },

  // ---- The piece (a cartel on a big screen, a sheet from the foot on a phone).
  { screen: "piece-feed", title: "A piece from the feed", kind: "overlay", start: "/feed/", ready: "#riverWall .card", sites: ["index.html#card", "index.html#openPiece"], roots: ["piece"],
    open: async (h) => { await h.click("#riverWall .card .photo"); }, target: PIECE },
  // Her own piece, also as it is drawn again in place after an edit, a list, a wish granted.
  { screen: "piece-own", title: "One of her own pieces", kind: "overlay", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#openEditSheet:2", "wishes.js#askGranted:2", "wishes.js#askGranted:3", "wishes.js#moodWall", "wishes.js#ownActions"], open: ownPiece, target: PIECE },
  { screen: "piece-friend", title: "A friend's piece (reserve, group gift)", kind: "overlay", start: visit, ready: "#vWall .card", open: visitPiece(3), target: PIECE },
  { screen: "piece-from-friends", title: "A piece from the Friends page", kind: "overlay", start: "/feed/?tab=friends", ready: "#fPeople .fcard", sites: ["friends.js#paintCircle", "friends.js#paintCircle:2"],
    open: async (h) => { await h.click("#fNew .ftile"); }, target: PIECE },
  { screen: "piece-from-activity", title: "A piece from Activity", kind: "overlay", start: "/feed/?tab=activity", ready: "#acList .acrow", sites: ["friends.js#activityRow", "friends.js#activityRow:2"],
    open: async (h) => { await h.click("#acList .acrow .shot"); }, target: PIECE },
  // A piece's own link (?p=), and Back and Forward through pieces.
  { screen: "piece-link", title: "A piece opened by its link", kind: "overlay", start: "/feed/?p=F0-A1", sites: ["index.html#openDeepLink", "index.html#openDeepLink:2", "index.html#openDeepLink:3", "index.html#openDeepLink:4", "index.html#(top level)", "index.html#(top level):2"], target: PIECE },

  // ---- Wishlist sheets.
  { screen: "add-want", title: "Add a want", kind: "sheet", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#openAddSheet"], roots: ["wSheet"], open: async (h) => { await h.click("#wAdd"); }, target: SHEET },
  { screen: "new-list", title: "A new list", kind: "sheet", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#openListSheet"], open: async (h) => { await h.click("#wTabs .wplus"); }, target: SHEET },
  // The same sheet as a new list (openListSheet), opened on an existing one.
  { screen: "edit-list", title: "Edit a list", kind: "sheet", start: "/feed/?tab=wishes", ready: "#wWall .card",
    open: async (h) => { await h.click("#wTabs .wtab >> nth=1"); await h.click("#wTabs .wedit"); }, target: SHEET },
  { screen: "delete-list-alert", title: "Delete a list?", kind: "dialog", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#openListSheet:2"],
    open: async (h) => { await h.click("#wTabs .wtab >> nth=1"); await h.click("#wTabs .wedit"); await h.wait(SHEET); await h.click("#wSheetPanel .wfoot .wline.soft"); }, target: ALERT },
  { screen: "wishlist-filter", title: "Wishlist filter (budget)", kind: "sheet", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#budgetSheet", "wishes.js#openFilterSheet"], open: async (h) => { await h.click("#wFilter"); }, target: SHEET },
  { screen: "friend-filter", title: "A friend's page filter (budget)", kind: "sheet", start: visit, ready: "#vWall .card", sites: ["friends.js#openVisitFilter"], open: async (h) => { await h.click("#vFilter"); }, target: SHEET },
  { screen: "feed-filter", title: "Feed filter (whose pieces, budget)", kind: "sheet", start: "/feed/", ready: "#riverWall .card", sites: ["index.html#openFeedFilter"], open: async (h) => { await h.click("#feedFilter"); }, target: SHEET },
  { screen: "share-ask", title: "Share: what the link opens, story, carousel, link", kind: "sheet", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#askShare"], open: async (h) => { await h.click("#wShare"); }, target: SHEET },
  { screen: "carousel", title: "Share as carousel", kind: "sheet", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#show"],
    open: async (h) => { await h.click("#wShare"); await h.wait(SHEET); await h.click("#wSheetPanel .shfoot .wbar >> nth=1"); await h.wait("#wSheetPanel.carousel"); }, target: SHEET, settleMs: 1500 },
  { screen: "share-list", title: "Share one list, or the whole profile instead", kind: "sheet", start: "/feed/?tab=wishes", ready: "#wWall .card",
    open: async (h) => { await h.click("#wTabs .wtab >> nth=1"); await h.click("#wShare"); }, target: SHEET },
  { screen: "wishlist-moodboard", title: "Wishlist, moodboard", kind: "page", start: "/feed/?tab=wishes", ready: "#wWall .card", open: async (h) => { await h.page.selectOption("#wGrid", "moodboard"); await h.wait("#wWall .moodcell"); } },
  { screen: "wishlist-single", title: "Wishlist, single (four a row on a wide screen)", kind: "page", start: "/feed/?tab=wishes", ready: "#wWall .card", open: async (h) => { await h.page.selectOption("#wGrid", "single"); await h.wait("#wWall .card"); } },
  { screen: "list-kept", title: "A list kept with others, for an occasion", kind: "sheet", fixtures: { kept: true }, start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#drawKeep"],
    open: async (h) => { await h.click("#wTabs .wtab >> nth=1"); await h.click("#wTabs .wedit"); await h.wait("#wSheetPanel .wpickrow"); }, target: SHEET },
  { screen: "list-shared-leave", title: "Leave a list shared with her?", kind: "dialog", fixtures: { kept: true }, start: "/feed/?tab=wishes", ready: "#wWall .card",
    open: async (h) => { await h.click("#wTabs .wtab >> nth=3"); await h.click("#wTabs .wedit"); await h.wait(SHEET); await h.click("#wSheetPanel .wlsec .wline.soft"); }, target: ALERT },
  { screen: "santa-line", title: "A Secret Santa name waiting", kind: "page", fixtures: { santa: true }, start: "/feed/?tab=wishes", ready: "#wPledges .wpledge >> nth=1" },
  { screen: "santa-hub", title: "Secret Santa: her circles", kind: "sheet", fixtures: { santa: true }, start: "/feed/?tab=wishes", ready: "#wPledges .wpledge >> nth=1", sites: ["santa.js#hub"],
    open: async (h) => { await menu(h); await h.click("#wSanta"); await h.wait("#wSheetPanel .santalinks"); }, target: SHEET },
  { screen: "santa-again", title: "Draw the names again?", kind: "dialog", fixtures: { santa: true }, start: "/feed/?tab=wishes", ready: "#wPledges .wpledge >> nth=1", sites: ["santa.js#circle"],
    open: async (h) => { await menu(h); await h.click("#wSanta"); await h.wait("#wSheetPanel .santalinks"); await h.click("#wSheetPanel .santabox > .wline.soft >> nth=0"); }, target: ALERT },
  { screen: "santa-delete", title: "Delete this circle?", kind: "dialog", fixtures: { santa: true }, start: "/feed/?tab=wishes", ready: "#wPledges .wpledge >> nth=1", sites: ["santa.js#circle:2"],
    open: async (h) => { await menu(h); await h.click("#wSanta"); await h.wait("#wSheetPanel .santalinks"); await h.click("#wSheetPanel .santabox > .wline.soft >> nth=1"); }, target: ALERT },
  { screen: "santa-setup", title: "A new Secret Santa", kind: "sheet", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["santa.js#setup"],
    open: async (h) => { await menu(h); await h.click("#wSanta"); await h.click("#wSheetPanel .wfoot .wbar"); await h.click("#wSheetPanel .wpickrow >> nth=0"); await h.fill("#wSheetPanel .wmpick input", "marie.dupont@example.com"); await h.click("#wSheetPanel .wpickrows .wline"); await h.click("#wSheetPanel .santaday .wline"); }, target: SHEET },
  { screen: "santa-name", title: "Secret Santa: the name", kind: "sheet", fixtures: { santa: "invited" }, start: "/feed/?tab=wishes", ready: "#wPledges .wpledge >> nth=1", sites: ["santa.js#reveal"],
    open: async (h) => { await h.click("#wPledges .wpledge >> nth=1"); await h.wait("#wSheetPanel .santacard.in"); }, target: SHEET, settleMs: 3400 },
  { screen: "santa-leave", title: "Leave this Secret Santa?", kind: "dialog", fixtures: { santa: "invited" }, start: "/feed/?tab=wishes", ready: "#wPledges .wpledge >> nth=1", sites: ["santa.js#reveal:2"],
    open: async (h) => { await h.click("#wPledges .wpledge >> nth=1"); await h.wait("#wSheetPanel .santacard.in"); await h.click("#wSheetPanel .santacard .leave"); }, target: ALERT, settleMs: 2600 },
  { screen: "leaving", title: "Delete my account: why?", kind: "sheet", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#openLeaving"],
    open: async (h) => { await menu(h); await h.click("#wEditProfile"); await h.wait(SHEET); await h.click("#wSheetPanel .wpdanger .wline"); await h.wait("#wSheetPanel .wleave"); }, target: SHEET },
  { screen: "delete-account-alert", title: "Delete your account?", kind: "dialog", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#ask"],
    open: async (h) => { await menu(h); await h.click("#wEditProfile"); await h.wait(SHEET); await h.click("#wSheetPanel .wpdanger .wline"); await h.click("#wSheetPanel .wleaveacts .wline.soft"); }, target: ALERT },
  { screen: "menu", title: "Her menu", kind: "menu", start: "/feed/?tab=wishes", ready: "#wWall .card", roots: ["wMenuBox"], open: menu, target: "#wMenuBox:not([hidden])" },
  { screen: "edit-profile", title: "Edit profile", kind: "sheet", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#openProfileSheet"], open: async (h) => { await menu(h); await h.click("#wEditProfile"); }, target: SHEET },
  { screen: "chat", title: "Write to Agathe (her conversation)", kind: "sheet", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#openChatSheet"],
    open: async (h) => { await menu(h); await h.click("#wWriteUs"); await h.wait("#wSheetPanel .cvoice"); }, target: SHEET },
  { screen: "feedback", title: "Make Wantd better (first message)", kind: "sheet", fixtures: { chat: "none" }, start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#openFeedbackSheet"],
    open: async (h) => { await menu(h); await h.click("#wWriteUs"); }, target: SHEET },
  { screen: "legal", title: "Privacy Policy", kind: "sheet", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#openLegal"], open: async (h) => { await menu(h); await h.click("#wPrivacy"); }, target: SHEET },
  { screen: "pledge-choose", title: "Choose the piece a promise becomes", kind: "sheet", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#openPledgeChoose"],
    open: async (h) => { await h.click("#wPledges .wpledge"); }, target: SHEET },
  { screen: "pledge-decline-alert", title: "Decline this promise?", kind: "dialog", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#openPledgeChoose:2"],
    open: async (h) => { await h.click("#wPledges .wpledge"); await h.wait(SHEET); await h.click("#wSheetPanel .wsubact"); }, target: ALERT },
  { screen: "pledge-choose-alert", title: "Choose this one?", kind: "dialog", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#openPledgeChoose:3"],
    open: async (h) => { await h.click("#wPledges .wpledge"); await h.wait(SHEET); await h.click("#wSheetPanel .wpledgerow >> nth=0"); }, target: ALERT },
  { screen: "shared-list-ask", title: "A list shared with her: Yes or No", kind: "dialog", fixtures: { shared: true }, start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#askNextShare"], target: ALERT },

  // ---- Sheets over her own piece.
  // A wish written by hand, with no shop link (SED-1116).
  { screen: "wishlist-free-wish", title: "Wishlist, a wish with no shop and no price first", kind: "page", fixtures: { freeWish: true }, start: "/feed/?tab=wishes", ready: '#wWall .card[data-id="ME-W1"]' },
  { screen: "friend-page-free-wish", title: "A friend's page with her wishes with no shop (no blank line under them)", kind: "page", fixtures: { freeWish: true }, start: visit, ready: '#vWall .card[data-id="V0001-W1"]',
    open: async (h) => { await h.page.evaluate(() => document.querySelector('#vWall .card[data-id="V0001-W1"]').scrollIntoView({ block: "center" })); await h.page.waitForTimeout(300); } },
  { screen: "add-free-wish", title: "Add a want: write a wish", kind: "sheet", start: "/feed/?tab=wishes", ready: "#wWall .card",
    open: async (h) => { await h.click("#wAdd"); await h.wait(SHEET); await h.click("#wSheetPanel .wwish"); await h.wait("#wSheetPanel .wphotoadd"); await h.page.waitForTimeout(500); }, target: SHEET },
  { screen: "edit-free-wish", title: "Edit a wish with no shop", kind: "sheet", fixtures: { freeWish: true }, start: "/feed/?tab=wishes", ready: '#wWall .card[data-id="ME-W1"]',
    open: async (h) => { await h.click('#wWall .card[data-id="ME-W1"] .photo'); await h.wait(PIECE); await h.click("#pieceBody .acts > .wline:nth-of-type(1)"); }, target: SHEET },
  { screen: "piece-free-wish", title: "A friend's wish with no shop: Reserve this gift", kind: "overlay", fixtures: { freeWish: true }, start: visit, ready: "#vWall .card", open: async (h) => { await h.click('#vWall .card[data-id="V0001-W1"] .photo'); await h.wait(PIECE); }, target: PIECE },
  { screen: "piece-free-wish-mine", title: "A friend's wish with no shop, reserved by her, with a price (group gift)", kind: "overlay", fixtures: { freeWish: true }, start: visit, ready: "#vWall .card", open: async (h) => { await h.click('#vWall .card[data-id="V0001-W2"] .photo'); await h.wait(PIECE); }, target: PIECE },
  { screen: "piece-free-wish-taken", title: "A friend's wish with no shop, reserved by someone else", kind: "overlay", fixtures: { freeWish: true }, start: visit, ready: "#vWall .card", open: async (h) => { await h.click('#vWall .card[data-id="V0001-W3"] .photo'); await h.wait(PIECE); }, target: PIECE },
  { screen: "edit-want", title: "Edit want", kind: "sheet", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#openEditSheet"], open: ownLine(1), target: SHEET },
  { screen: "edit-want-crop", title: "Crop a photo", kind: "sheet", start: "/feed/?tab=wishes", ready: "#wWall .card",
    open: async (h) => { await ownLine(1)(h); await h.wait(SHEET); await h.click("#wSheetPanel .wphotoacts > .wline >> nth=-1"); await h.wait("#wSheetPanel .wcropframe"); }, target: SHEET },
  { screen: "gift-note-read", title: "A note was waiting with this gift", kind: "sheet", fixtures: { note: true }, start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#openUnwrapNote"],
    open: async (h) => { await ownLine(4)(h); await h.wait(SHEET); await h.click("#wSheetPanel .wfoot .wbar"); await h.wait("#wSheetPanel .wunwrap"); }, target: SHEET, settleMs: 5000 },
  { screen: "in-which-lists", title: "In which lists?", kind: "sheet", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#openListsSheet"], open: ownLine(2), target: SHEET },
  { screen: "wish-granted", title: "Wish granted: was it a gift?", kind: "sheet", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#askGranted"], open: ownLine(4), target: SHEET },
  { screen: "delete-want-alert", title: "Delete this want?", kind: "dialog", start: "/feed/?tab=wishes", ready: "#wWall .card", sites: ["wishes.js#confirmDelete"], roots: ["wAlert"], open: ownLine(5), target: ALERT },

  // ---- Friends.
  { screen: "member-search", title: "Find a member", kind: "sheet", start: "/feed/?tab=friends", ready: "#fPeople .fcard", sites: ["friends.js#openMemberSearch"],
    open: async (h) => { await h.click("#searchToggle"); await h.wait(SHEET); await h.fill("#wSheetPanel input", "wtd"); await h.wait("#wSheetPanel .fwaitrow"); }, target: SHEET },
  { screen: "pledge-offer", title: "Offer an amount (promise)", kind: "sheet", start: visit, ready: "#vWall .card", sites: ["friends.js#openPledgeSheet"], open: async (h) => { await h.click("#vPledge"); }, target: SHEET },
  { screen: "rewant-which-list", title: "Want it too: which list?", kind: "sheet", start: visit, ready: "#vWall .card", sites: ["friends.js#wantPiece"],
    open: async (h) => { await visitPiece(1)(h); await h.click("#pieceBody .flines > .wline >> nth=0"); }, target: SHEET },
  { screen: "reserve-alert", title: "Reserve this gift?", kind: "dialog", start: visit, ready: "#vWall .card", sites: ["friends.js#confirmReserve"],
    open: async (h) => { await visitPiece(1)(h); await h.click("#pieceBody .flines > .wline >> nth=1"); }, target: ALERT },
  { screen: "unwant-alert", title: "Unwant this? (a friend's piece she has too)", kind: "dialog", start: visit, ready: "#vWall .card", sites: ["friends.js#confirmUnwant"],
    open: async (h) => { await visitPiece(6)(h); await h.click("#pieceBody .flines > .wline >> nth=0"); }, target: ALERT },
  { screen: "unfollow-alert", title: "Stop following?", kind: "dialog", start: "/feed/?tab=followers", ready: "#flList .flrow", sites: ["friends.js#standOf"] ,
    open: async (h) => { await h.click("#flList .flrow .stand:not(:has(b))"); }, target: ALERT },
  { screen: "report-alert", title: "Report this piece?", kind: "dialog", start: visit, ready: "#vWall .card", sites: ["friends.js#confirmReport"],
    open: async (h) => { await visitPiece(1)(h); await h.click("#pieceBody .flines .freport"); }, target: ALERT },
  { screen: "gift-note", title: "A note with the gift", kind: "sheet", start: visit, ready: "#vWall .card", sites: ["friends.js#openNote"],
    open: async (h) => { await visitPiece(4)(h); await h.click("#pieceBody .flines > .wline >> nth=2"); }, target: SHEET },
  { screen: "group-gift-share", title: "Your share of a group gift", kind: "sheet", start: visit, ready: "#vWall .card", sites: ["friends.js#openContribute"],
    open: async (h) => { await visitPiece(3)(h); await h.click("#pieceBody .fpot .wline >> nth=0"); }, target: SHEET },
  { screen: "rating", title: "Would you recommend it? (stars)", kind: "sheet", start: visit, ready: "#vWall .card", sites: ["wishes.js#askRating"],
    open: async (h) => { await visitPiece(1)(h); await h.click("#pieceBody .rating .rtap >> nth=3"); }, target: SHEET },

  // ---- The entrance (full screen, cobalt) and the email door.
  { screen: "entrance-name", title: "Entrance: your name", kind: "overlay", start: ENTRANCE, sites: ["wishes.js#nameScreen", "wishes.js#(top level)"], roots: ["wEnter"], target: ENTER },
  { screen: "entrance-birthday", title: "Entrance: your birthday", kind: "overlay", start: ENTRANCE, sites: ["wishes.js#birthdayScreen"], open: throughName, target: ENTER },
  { screen: "entrance-made-for", title: "Entrance: whose pieces", kind: "overlay", start: ENTRANCE, sites: ["wishes.js#madeForScreen"], open: throughBirthday, target: ENTER },
  { screen: "entrance-love", title: "Entrance: tap what you love, nothing touched", kind: "overlay", start: ENTRANCE, sites: ["wishes.js#loveScreen"], open: toLove, target: "#wEnter .epage.love.in" },
  { screen: "entrance-love-picked", title: "Entrance: tap what you love, four touched", kind: "overlay", start: ENTRANCE, open: async (h) => { await toLove(h); await touch("#wEnter", [1, 1], [2, 1], [3, 2], [1, 3])(h); }, target: "#wEnter .lgo:not(:disabled)" },
  { screen: "feed-love", title: "Feed: tap what you love, asked once", kind: "overlay", fixtures: { start: true }, start: "/feed/", ready: "#riverWall .card", roots: ["wStart"],
    open: async (h) => { await h.wait("#wStart.in"); await touch("#wStart", [1, 1], [3, 1], [2, 2])(h); }, target: "#wStart .lgo:not(:disabled)" },
  { screen: "entrance-heard", title: "Entrance: how did you hear about us", kind: "overlay", start: ENTRANCE, sites: ["wishes.js#heardScreen"], open: throughMadeFor, target: ENTER },
  { screen: "entrance-welcome", title: "Entrance: welcome", kind: "overlay", start: ENTRANCE, sites: ["wishes.js#readyScreen"],
    open: async (h) => { await throughMadeFor(h); await h.click("#wEnter .epage.in .eheard button"); await h.click("#wEnter .epage.in .ebar.ready"); await h.wait("#wEnter .epage.ready.a3"); }, target: ENTER, settleMs: 1800 },
  { screen: "entrance-newcomer", title: "Entrance of a real newcomer", kind: "overlay", fixtures: { newcomer: true }, start: "/feed/?tab=wishes", sites: ["wishes.js#load"], target: ENTER },
  { screen: "email-door", title: "Continue with email: your email", kind: "overlay", signedIn: false, start: "/feed/?tab=wishes&bridge", ready: "#wDoor:not([hidden]) .way", sites: ["wishes.js#emailScreen", "wishes.js#buildDoor"],
    open: async (h) => { await h.click("#wDoorWays .way.plain >> nth=-1"); }, target: ENTER },
  { screen: "email-code", title: "Continue with email: the code", kind: "overlay", signedIn: false, start: "/feed/?tab=wishes&bridge", ready: "#wDoor:not([hidden]) .way", sites: ["wishes.js#codeScreen"],
    open: async (h) => { await h.click("#wDoorWays .way.plain >> nth=-1"); await h.wait(ENTER); await h.fill("#wEnter .epage.in input", "claire@example.com"); await h.click("#wEnter .epage.in .ebar.ready"); await h.wait("#wEnter .epage.in input.ecode"); }, target: ENTER },
];
