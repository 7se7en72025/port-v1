const assetRoot = "/design-work/oasis-app/";

export const oasisFile = "https://www.figma.com/design/quPRzwNDt2DDf3wN1VpCxG/Oasis-App--25";

export const oasisWorkflow = [
  {
    id: "need",
    name: "What went on the home screen",
    description: "At Oasis, people open the app to check an event, book a show, order food, use their wallet or buy merchandise. We gave each of these a separate tile.",
  },
  {
    id: "plan",
    name: "Ordering food",
    description: "We mapped out what happens between choosing a stall and collecting an order. That helped us decide where the cart and order status should sit.",
  },
  {
    id: "inspiration",
    name: "Poster references",
    description: "We looked through Pinterest, Behance and live websites for fest posters, album covers and manga panels. We liked how the angled cuts separated one image from the next.",
  },
  {
    id: "shortlist",
    name: "App references",
    description: "We shortlisted around ten screens where the labels were easy to read even with artwork behind them.",
  },
  {
    id: "combine",
    name: "From posters to buttons",
    description: "We took the angled cuts from posters, the panels from manga and the short labels from the apps we’d shortlisted. That’s how we arrived at the tiles for the home screen.",
  },
  {
    id: "drafts",
    name: "Eight versions of the home screen",
    description: "We tried neon signs, torn paper, scrolls and Polaroid-style photos. We compared how much room each layout left for the menu.",
  },
  {
    id: "review",
    name: "Checking an order",
    description: "We checked what a student would see when a stall accepted an order, started preparing it, marked it ready or cancelled it.",
  },
  {
    id: "final",
    name: "The design we shared with the developers",
    description: "We gave the artist poster the largest panel and kept Food, Wallet, Events, Shows and Merch on the same screen. We then handed the designs to the developers.",
  },
] as const;

export const oasisBoards = [
  { stage: "inspiration", title: "Posters, covers and cut-outs", name: "visual-board", height: 1247, alt: "Original Oasis inspiration board with posters, album art, manga and cut-out compositions", figma: oasisFile + "?node-id=0-1" },
  { stage: "shortlist", title: "App screens we shortlisted", name: "interface-board", height: 1256, alt: "Oasis reference board of app tiles, menus, type and visual treatments", figma: oasisFile + "?node-id=0-1" },
  { stage: "drafts", title: "Eight home-screen drafts", name: "home-drafts", height: 1164, alt: "Eight different Oasis home layouts, including neon signage, torn-paper and collage directions", figma: oasisFile + "?node-id=40-11" },
  { stage: "review", title: "From choosing a stall to collecting the order", name: "food-review", height: 1349, alt: "Food review board showing stall lists, menus, a cart and the different order statuses", figma: oasisFile + "?node-id=2229-1146" },
].map((board) => ({ ...board, src: assetRoot + board.name + ".webp", width: 1800 }));

export const oasisScreenGroups = [
  {
    title: "Find your way",
    description: "Sign in, choose a section and see what’s on.",
    screens: [
      { name: "login", title: "Login", note: "You can sign in with Google or use your login details.", alt: "Oasis sign-in with festival photos and two sign-in methods" },
      { name: "home", title: "Home", note: "The artist’s poster takes up the most space. Each of the five sections still has its own label.", alt: "Festival home with an artist poster and labelled diagonal tiles for each destination" },
      { name: "events", title: "Events", note: "Pick a date to see what’s happening that day, along with the timings and venues.", alt: "Event cards with venue and time above a row of date tabs" },
    ],
  },
  {
    title: "Order, pay and split",
    description: "You can open Wallet straight from the home screen. To split a food bill with friends, go to Food and tap Split.",
    screens: [
      { name: "food", title: "Food", note: "The tabs at the bottom let you look for a stall, split a bill or check an order.", alt: "Food stall directory with Stalls, Split and Orders tabs" },
      { name: "wallet", title: "Wallet", note: "Your balance comes first, so you know how much you have before you pay.", alt: "Wallet balance above payment controls and a transaction list" },
      { name: "split-members", title: "Who’s sharing the bill?", note: "The names you’ve selected appear together, so you can check if you’ve missed anyone.", alt: "Bill-splitting member selection with checked rows and selected profiles" },
      { name: "even-split", title: "Check each share", note: "Before you confirm, you can see the full bill and how much each friend owes.", alt: "Even split with the order total, amount per person and a confirmation button" },
    ],
  },
  {
    title: "Show tickets and merchandise",
    description: "You can see who’s performing, where and at what time. When you shop for merchandise, the size, price and quantity are all in one place.",
    screens: [
      { name: "show-n2o", title: "N2O", note: "You can check who’s performing at Main Audi and book a ticket on the same screen.", alt: "N2O lineup with date, Main Audi venue and ticket controls" },
      { name: "show-bolly-nite", title: "Bolly Nite", note: "The date and venue are next to the poster, so you know when to reach South Park.", alt: "Bolly Nite lineup with the date, South Park venue and artist links" },
      { name: "merch", title: "Merch", note: "You can choose a size and quantity and check what you’ve already collected.", alt: "Merch shop showing product, available sizes, quantity and purchase status" },
    ],
  },
].map((group) => ({
  ...group,
  screens: group.screens.map((screen) => ({ ...screen, src: assetRoot + screen.name + ".webp", width: 786, height: 1704 })),
}));
