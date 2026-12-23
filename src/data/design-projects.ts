import { figmaArtwork } from "./project-media";

export type DesignScreen = {
  id: string;
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  decisionTitle: string;
  decision: string;
};

export type AppRelease = {
  downloadCount: string;
  googlePlayUrl: string;
};

export type DesignProject = {
  slug: string;
  title: string;
  type: "Website" | "Mobile app" | "Web portal" | "Event visuals";
  description: string;
  role: string;
  brief: string;
  tone: "oasisWeb" | "oasisApp" | "apogeeApp" | "apogeeWeb" | "anant" | "swd" | "farewell" | "festivalPrint" | "recruitment";
  screens: [DesignScreen, ...DesignScreen[]];
  figma?: string;
  brand?: string;
  release?: AppRelease;
};

function screenExport(
  id: string,
  title: string,
  alt: string,
  decisionTitle: string,
  decision: string,
  [width, height]: [number, number] = [1920, 1080],
): DesignScreen {
  return { id, title, src: "/design-work/" + id + ".webp", alt, width, height, decisionTitle, decision };
}

export const designProjects: DesignProject[] = [
  {
    slug: "oasis-app",
    title: "Oasis 2025 app",
    type: "Mobile app",
    description: "I helped design the Oasis app for checking event timings, ordering food and splitting bills.",
    role: "I helped design the home screen and the steps for ordering food.",
    brief: "We wanted the artist poster to fill most of the screen while keeping the wallet and food menu one tap away.",
    tone: "oasisApp",
    screens: [
      {
        id: "oasis-home",
        title: "Festival home",
        src: "/design-work/oasis-home.webp",
        alt: "Oasis app home screen with a festival poster and separate tiles for shows, the wallet, food and merchandise",
        width: 1000,
        height: 2168,
        decisionTitle: "The artist poster",
        decision:
          "I kept the largest tile for the artist poster and grouped Shows, Wallet and Food in a row below it.",
      },
    ],
    figma: "https://www.figma.com/design/quPRzwNDt2DDf3wN1VpCxG/Oasis-App--25?node-id=2319-1748",
    brand: "https://www.figma.com/design/6v9SNhpv6GcySo1lT67ehJ/Oasis-25-",
    release: {
      downloadCount: "1K+",
      googlePlayUrl: "https://play.google.com/store/apps/details?id=com.dvm.oasis2025rn",
    },
  },
  {
    slug: "apogee-app",
    title: "APOGEE 2026 app",
    type: "Mobile app",
    description: "For APOGEE, our technical fest, I designed the home screen, food menu and show booking screens.",
    role: "The layout of the home screen and the steps for ordering food and booking a show.",
    brief: "The app had to look like a handheld console, but someone rushing to a show still needed to find their ticket quickly.",
    tone: "apogeeApp",
    screens: [
      {
        id: "apogee-home",
        ...figmaArtwork["15-67"],
        alt: "The APOGEE app home screen with colourful festival shortcuts in a retro handheld console frame",
        decisionTitle: "The home screen",
        decision: "I put Events in the centre and gave Food, Merch, Shows and Wallet their own colours. You can read the labels even if you don’t recognise the icons.",
      },
      {
        id: "apogee-food",
        ...figmaArtwork["15-70"],
        alt: "The APOGEE food menu with quantity controls, item prices and a running total above the View Cart button",
        decisionTitle: "Checking the bill while you order",
        decision: "I kept the running total next to View Cart. If you add another item, you can see how much the bill comes to without leaving the menu.",
      },
    ],
    figma: "https://www.figma.com/design/LFGYOJfI64TPpoccqIgqwR/APOGEE--26-APP",
    release: {
      downloadCount: "1K+",
      googlePlayUrl: "https://play.google.com/store/apps/details?id=org.bitsdvm.apogee2026",
    },
  },
  {
    slug: "swd-redesign",
    title: "Student Welfare Division portal",
    type: "Web portal",
    description: "I redesigned the BITS Pilani portal where students check their dues and apply for scholarships.",
    role: "I reviewed the old portal and redesigned the menu, forms and tables.",
    brief: "On the old portal, you had to go through several small tables to find your mess bill. I gave arrears, mess bills and SWD payments separate sections.",
    tone: "swd",
    screens: [
      screenExport("swd-overview-after", "Redesigned overview", "Redesigned Student Welfare Division overview with left navigation and separate contact panels", "Put contacts and notices in separate panels", "The overview keeps the service menu on the left and puts contact details and notices in their own panels."),
      screenExport("swd-overview-before", "Original overview", "Original green Student Welfare Division overview with a small menu and contact details in the main panel", "The original overview", "The contact information and notices previously shared one panel with different amounts of space for each.", [1898, 1045]),
      screenExport("swd-dues-after", "Redesigned dues page", "Redesigned dues page with navigation tabs and separate tables for arrears, mess and SWD payments", "Separate dues by purpose", "Arrears, mess bills and SWD payments each get their own block, so students can go straight to the table they need.", [1920, 1748]),
      screenExport("swd-dues-before", "Original dues page", "Original dues page with several small green tables stacked in a narrow column", "The original dues page", "The old page stacked several narrow tables in one column. The comparison shows how much room each table gained in the redesign.", [1898, 1793]),
    ],
  },
  {
    slug: "oasis-website",
    title: "Oasis website",
    type: "Website",
    description: "I designed the Oasis 2025 homepage around an illustration of the mountains at sunset.",
    role: "The homepage, countdown and registration link.",
    brief: "How do you show when the fest starts and where to register without covering the illustration?",
    tone: "oasisWeb",
    screens: [
      {
        id: "oasis-landing",
        title: "Festival landing",
        src: "/design-work/oasis-web.webp",
        alt: "Oasis website hero with a sunset mountain scene, festival countdown and register button",
        width: 1920,
        height: 1080,
        decisionTitle: "Registration and countdown",
        decision:
          "I placed the registration button on the dark patch at the bottom right, where the text stood out. The countdown sits above it, against the sky.",
      },
    ],
  },
  {
    slug: "apogee-website",
    title: "APOGEE website",
    type: "Website",
    description: "I designed the APOGEE website around a neon city, with links to events, speakers and registration.",
    role: "The homepage, event listings and registration pages.",
    brief: "The city took up most of the page. Visitors still needed to find an event and register for it.",
    tone: "apogeeWeb",
    screens: [
      {
        id: "apogee-landing",
        title: "Symposium landing",
        src: "/design-work/apogee-web.webp",
        alt: "APOGEE website with a neon city scene, event navigation and a registration link",
        width: 1919,
        height: 890,
        decisionTitle: "Navigation around the illustration",
        decision:
          "I kept the city in the centre and moved the event list, speakers and contact details to the left. I labelled the beacon Register so people knew they could click it.",
      },
    ],
  },
  {
    slug: "team-anant",
    title: "Team Anant website",
    type: "Website",
    description: "I redesigned the website for Team Anant, the student satellite team at BITS Pilani.",
    role: "I designed the desktop and mobile pages for the mission, the team and their updates.",
    brief: "Someone visiting for the first time should be able to understand what the satellite does and how each part works.",
    tone: "anant",
    screens: [
      screenExport("anant-landing", "Landing", "The Team Anant logo and navigation over a view of Earth and a satellite", "The satellite on the home page", "I opened with a view of the satellite above Earth. The menu stays in place as you scroll through the project."),
      screenExport("anant-updates", "Updates", "A carousel of Team Anant updates with category controls and a selected article", "Project updates", "I kept the arrow buttons in the same place so you can browse updates without moving the pointer."),
      screenExport("anant-subsystems", "Subsystems", "A list of satellite subsystems beside the selected subsystem’s description", "Put the explanation beside the menu", "Readers can move between the satellite’s subsystems and see the selected one explained beside the list."),
      screenExport("anant-team", "Team overview", "Team lead and system team members arranged on a dark page", "Start with the people leading each team", "The team lead appears first. The system leads are grouped below so readers can see who works on each part."),
      screenExport("anant-subteam", "Subteam roster", "Subteam selector with senior and junior member rows", "Group members by team and year", "The selector stays above the roster. Each year has its own row, so a longer team list stays easy to scan."),
      screenExport("anant-contact", "Contact", "Team Anant contact form with name, email, mobile number and a message field", "Keep the contact form on one screen", "The contact fields sit beside the message box with one send action below.", [1920, 1290]),
    ],
  },
  {
    slug: "farewell-25-1",
    title: "Farewell 25.1",
    type: "Event visuals",
    description: "I tried three layouts for introducing our graduating seniors at the department farewell.",
    role: "I tried a carousel, a game profile and a playlist for the farewell tributes.",
    brief: "We wanted everyone at the farewell to recognise the senior on screen, whichever theme we used.",
    tone: "farewell",
    screens: [
      screenExport("farewell-tribute", "Tribute carousel", "Red farewell screen with one graduate’s portrait centred above department tabs", "Portrait carousel", "I put one portrait in the centre and left the edges of the neighbouring cards visible so people knew they could scroll."),
      screenExport("farewell-game", "Game profile", "Game-inspired farewell layout with a graduate’s portrait, profile panel and playful controls", "Game-style profiles", "I put the graduate’s name and portrait where a player profile would usually appear."),
      screenExport("farewell-playlist", "Playlist tribute", "Purple playlist-inspired farewell layout with a list of graduates and a selected profile", "Keep the list and the profile together", "The selected graduate stays visible beside the playlist, so the name and portrait stay connected as people browse."),
    ],
  },
  {
    slug: "festival-print",
    title: "Festival posters and standees",
    type: "Event visuals",
    description: "I designed posters and standees for Oasis and APOGEE, covering app downloads, food orders and bill splitting.",
    role: "The app download posters and the standees explaining food orders and bill splitting.",
    brief: "Someone walking past a stall should be able to scan the code and see how to order food or split the bill.",
    tone: "festivalPrint",
    screens: [
      {
        id: "apogee-launch-poster",
        ...figmaArtwork["16-3851"],
        alt: "An amber poster for the APOGEE 2026 app with two handheld-style screens and download QR codes",
        decisionTitle: "App previews and QR codes",
        decision: "I put the QR codes next to the home screen and food menu so students could see what they were downloading.",
      },
    ],
  },
  {
    slug: "dvm-recruitment",
    title: "DVM recruitment posters",
    type: "Event visuals",
    description: "I designed three recruitment posters for the Department of Visual Media.",
    role: "The layout, lettering and QR code placement for all three posters.",
    brief: "Students looking at the poster needed to know which teams were recruiting and how to apply.",
    tone: "recruitment",
    screens: [
      {
        id: "dvm-recruitment-green",
        ...figmaArtwork["9-1017"],
        alt: "Green DVM recruitment poster showing the department logo, roles and registration QR code",
        decisionTitle: "Open roles and applications",
        decision: "I arranged the roles around the DVM logo and put the application details below it.",
      },
    ],
  },
];
