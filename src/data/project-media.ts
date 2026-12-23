export type GalleryImage = {
  title: string;
  src: string;
  width: number;
  height: number;
  alt?: string;
};

type MediaLayout = "app" | "wide" | "compare" | "prints";

export type GallerySection = {
  title: string;
  layout: "phones" | "wide" | "compare" | "prints";
  images: GalleryImage[];
};

export type ProjectMedia = {
  cover: GalleryImage[];
  layout: MediaLayout;
  sections: GallerySection[];
};

function artwork(id: string, title: string, width: number, height: number, alt?: string): GalleryImage {
  return { title, src: "/design-work/figma/" + id + ".webp", width, height, alt };
}

// Each key is the original Figma node ID with a hyphen in place of the colon.
export const figmaArtwork = {
  "9-310": artwork("9-310", "Desktop layout", 1820, 1024),
  "9-602": artwork("9-602", "Mobile profile with compact header", 393, 852),
  "9-804": artwork("9-804", "Mobile profile with full header", 393, 852),
  "9-1017": artwork("9-1017", "Green recruitment poster", 1125, 1592),
  "9-2143": artwork("9-2143", "Green recruitment poster, alternate layout", 1125, 1592),
  "9-3442": artwork("9-3442", "Blue recruitment poster", 1125, 1592),
  "9-3627": artwork("9-3627", "Oasis app poster with store codes", 1287, 1820),
  "9-3675": artwork("9-3675", "Oasis app alternate poster", 1287, 1820),
  "9-3724": artwork("9-3724", "Oasis app digital poster", 1456, 1820),
  "9-3752": artwork("9-3752", "Oasis app launch standee", 910, 1820),
  "9-3800": artwork("9-3800", "Oasis food ordering standee", 910, 1820),
  "9-3823": artwork("9-3823", "Oasis bill-splitting standee", 910, 1820),
  "15-67": artwork("15-67", "Home with festival shortcuts", 430, 932, "Colourful tiles for events, food, shows, wallet, merch and gallery in a handheld-style frame"),
  "15-68": artwork("15-68", "Food stalls", 430, 932),
  "15-69": artwork("15-69", "Stalls by lane", 430, 932),
  "15-70": artwork("15-70", "Menu and cart shortcut", 430, 932),
  "15-71": artwork("15-71", "Order status", 430, 932),
  "15-72": artwork("15-72", "Festival contacts", 430, 932, "Contact cards with names and team roles"),
  "15-73": artwork("15-73", "Sachin–Jigar and Arpit Bala", 430, 932),
  "15-74": artwork("15-74", "Asees Kaur and Raga", 430, 932),
  "15-75": artwork("15-75", "Darzi", 430, 932),
  "15-76": artwork("15-76", "N2O with Ashish Solanki and Vivek Samtani", 430, 932),
  "15-77": artwork("15-77", "T-shirt, front", 430, 932),
  "15-78": artwork("15-78", "T-shirt, back", 430, 932),
  "15-80": artwork("15-80", "Festival homepage", 1920, 1080),
  "15-81": artwork("15-81", "An event page", 1920, 1080),
  "15-82": artwork("15-82", "Event categories", 1920, 1080),
  "15-83": artwork("15-83", "Registration instructions", 1920, 1080),
  "15-84": artwork("15-84", "Registration form", 1920, 1080),
  "15-85": artwork("15-85", "Contact page", 1920, 1080),
  "15-86": artwork("15-86", "Site menu", 1920, 1080),
  "15-87": artwork("15-87", "Festival video cover", 1920, 1080),
  "15-89": artwork("15-89", "About APOGEE", 1920, 1080),
  "15-90": artwork("15-90", "Terminal-style loading screen", 1920, 1080),
  "15-91": artwork("15-91", "Registration instructions", 1920, 1080),
  "15-92": artwork("15-92", "Desktop registration", 1920, 1080),
  "15-93": artwork("15-93", "Events", 1920, 1080),
  "15-94": artwork("15-94", "Speakers", 1920, 1080),
  "15-95": artwork("15-95", "Contact page", 1920, 1080),
  "15-96": artwork("15-96", "Mobile registration instructions", 393, 852),
  "15-98": artwork("15-98", "Alternate homepage export", 1920, 1078),
  "15-99": artwork("15-99", "Full desktop website", 1920, 8850),
  "15-100": artwork("15-100", "Full mobile page", 393, 7014),
  "15-101": artwork("15-101", "Selected subsystem on mobile", 393, 820),
  "15-102": artwork("15-102", "Mobile team page", 393, 852),
  "15-105": artwork("15-105", "Original overview", 1898, 1045),
  "15-107": artwork("15-107", "Redesigned overview", 1920, 1080),
  "15-109": artwork("15-109", "Original profile", 1898, 1045),
  "15-111": artwork("15-111", "Redesigned profile", 1920, 1080),
  "15-113": artwork("15-113", "Original dues page", 1898, 1793),
  "15-115": artwork("15-115", "Redesigned dues page", 1920, 1748),
  "15-117": artwork("15-117", "Original scholarship page", 1898, 1578),
  "15-119": artwork("15-119", "Redesigned scholarship page", 1920, 1596),
  "15-121": artwork("15-121", "Original travel concessions page", 1898, 1142),
  "15-123": artwork("15-123", "Redesigned travel concessions page", 1920, 1080),
  "15-125": artwork("15-125", "Original clubs page", 1898, 2121),
  "15-127": artwork("15-127", "Redesigned clubs page", 1920, 1950),
  "15-129": artwork("15-129", "Original certificates page", 1898, 1045),
  "15-131": artwork("15-131", "Redesigned certificates page", 1920, 1080),
  "15-133": artwork("15-133", "Tribute carousel", 1920, 1080),
  "15-134": artwork("15-134", "Game-style profile", 1920, 1080),
  "15-135": artwork("15-135", "Playlist tribute", 1920, 1080),
  "16-3851": artwork("16-3851", "APOGEE app poster", 1244, 1820),
  "16-3894": artwork("16-3894", "APOGEE launch standee", 910, 1820),
  "16-3941": artwork("16-3941", "APOGEE food ordering standee", 910, 1820),
  "17-67": artwork("17-67", "Homepage", 1920, 1080),
  "17-68": artwork("17-68", "About Team Anant", 1920, 1080),
  "17-69": artwork("17-69", "Updates", 1920, 1080),
  "17-70": artwork("17-70", "Publications", 1920, 1080),
  "17-71": artwork("17-71", "Satellite subsystems", 1920, 1080),
  "17-72": artwork("17-72", "Team leads", 1920, 1080),
  "17-73": artwork("17-73", "Subteam members", 1920, 1080),
  "17-74": artwork("17-74", "Contact form", 1920, 1290),
};

export const projectMedia: Partial<Record<string, ProjectMedia>> = {
  "apogee-app": {
    cover: [figmaArtwork["15-67"], figmaArtwork["15-73"], figmaArtwork["15-77"]],
    layout: "app",
    sections: [
      {
        title: "Using the app at APOGEE",
        layout: "phones",
        images: [
          figmaArtwork["15-67"],
          figmaArtwork["15-72"],
        ],
      },
      {
        title: "Ordering food",
        layout: "phones",
        images: [
          figmaArtwork["15-68"],
          figmaArtwork["15-69"],
          figmaArtwork["15-70"],
          figmaArtwork["15-71"],
        ],
      },
      {
        title: "Live shows",
        layout: "phones",
        images: [
          figmaArtwork["15-73"],
          figmaArtwork["15-74"],
          figmaArtwork["15-75"],
          figmaArtwork["15-76"],
        ],
      },
      {
        title: "Merchandise",
        layout: "phones",
        images: [
          figmaArtwork["15-77"],
          figmaArtwork["15-78"],
        ],
      },
    ],
  },
  "swd-redesign": {
    cover: [figmaArtwork["15-113"], figmaArtwork["15-115"]],
    layout: "compare",
    sections: [
      {
        title: "Overview",
        layout: "compare",
        images: [
          figmaArtwork["15-105"],
          figmaArtwork["15-107"],
        ],
      },
      {
        title: "Student profile",
        layout: "compare",
        images: [
          figmaArtwork["15-109"],
          figmaArtwork["15-111"],
        ],
      },
      {
        title: "Dues and arrears",
        layout: "compare",
        images: [
          figmaArtwork["15-113"],
          figmaArtwork["15-115"],
        ],
      },
      {
        title: "Scholarships",
        layout: "compare",
        images: [
          figmaArtwork["15-117"],
          figmaArtwork["15-119"],
        ],
      },
      {
        title: "Travel concessions",
        layout: "compare",
        images: [
          figmaArtwork["15-121"],
          figmaArtwork["15-123"],
        ],
      },
      {
        title: "Clubs",
        layout: "compare",
        images: [
          figmaArtwork["15-125"],
          figmaArtwork["15-127"],
        ],
      },
      {
        title: "Certificates",
        layout: "compare",
        images: [
          figmaArtwork["15-129"],
          figmaArtwork["15-131"],
        ],
      },
    ],
  },
  "oasis-website": {
    // Same screen as 15-80 with the empty sponsor placeholders removed.
    cover: [{ ...figmaArtwork["15-80"], src: "/design-work/oasis-web-cover.webp" }],
    layout: "wide",
    sections: [
      {
        title: "Finding an event",
        layout: "wide",
        images: [
          figmaArtwork["15-80"],
          figmaArtwork["15-81"],
          figmaArtwork["15-82"],
          figmaArtwork["15-86"],
        ],
      },
      {
        title: "Registering and getting help",
        layout: "wide",
        images: [
          figmaArtwork["15-83"],
          figmaArtwork["15-84"],
          figmaArtwork["15-85"],
          figmaArtwork["15-87"],
        ],
      },
    ],
  },
  "apogee-website": {
    cover: [figmaArtwork["15-92"]],
    layout: "wide",
    sections: [
      {
        title: "Exploring APOGEE",
        layout: "wide",
        images: [
          figmaArtwork["15-90"],
          figmaArtwork["15-89"],
          figmaArtwork["15-93"],
          figmaArtwork["15-94"],
          figmaArtwork["15-95"],
        ],
      },
      {
        title: "Registration",
        layout: "wide",
        images: [
          figmaArtwork["15-91"],
          figmaArtwork["15-92"],
        ],
      },
      {
        title: "Registration on a phone",
        layout: "phones",
        images: [
          figmaArtwork["15-96"],
        ],
      },
    ],
  },
  "team-anant": {
    cover: [figmaArtwork["17-67"]],
    layout: "wide",
    sections: [
      {
        title: "The website on a computer",
        layout: "wide",
        images: [
          figmaArtwork["17-67"],
          figmaArtwork["17-68"],
          figmaArtwork["17-69"],
          figmaArtwork["17-70"],
          figmaArtwork["17-71"],
          figmaArtwork["17-72"],
          figmaArtwork["17-73"],
          figmaArtwork["17-74"],
        ],
      },
      {
        title: "The website on a phone",
        layout: "phones",
        images: [
          figmaArtwork["15-101"],
          figmaArtwork["15-102"],
        ],
      },
      {
        title: "Full-page layouts",
        layout: "wide",
        images: [
          figmaArtwork["15-98"],
          figmaArtwork["15-99"],
          figmaArtwork["15-100"],
        ],
      },
    ],
  },
  "farewell-25-1": {
    cover: [figmaArtwork["15-133"]],
    layout: "wide",
    sections: [
      {
        title: "Three ideas for the farewell",
        layout: "wide",
        images: [
          figmaArtwork["15-133"],
          figmaArtwork["15-134"],
          figmaArtwork["15-135"],
        ],
      },
      {
        title: "Game-style layouts on desktop and mobile",
        layout: "wide",
        images: [
          figmaArtwork["9-310"],
          figmaArtwork["9-602"],
          figmaArtwork["9-804"],
        ],
      },
    ],
  },
  "festival-print": {
    cover: [figmaArtwork["16-3851"], figmaArtwork["9-3627"]],
    layout: "prints",
    sections: [
      {
        title: "Oasis app campaign",
        layout: "prints",
        images: [
          figmaArtwork["9-3627"],
          figmaArtwork["9-3675"],
          figmaArtwork["9-3724"],
          figmaArtwork["9-3752"],
          figmaArtwork["9-3800"],
          figmaArtwork["9-3823"],
        ],
      },
      {
        title: "APOGEE app campaign",
        layout: "prints",
        images: [
          figmaArtwork["16-3851"],
          figmaArtwork["16-3894"],
          figmaArtwork["16-3941"],
        ],
      },
    ],
  },
  "dvm-recruitment": {
    cover: [figmaArtwork["9-1017"], figmaArtwork["9-3442"]],
    layout: "prints",
    sections: [
      {
        title: "Recruitment posters",
        layout: "prints",
        images: [
          figmaArtwork["9-1017"],
          figmaArtwork["9-2143"],
          figmaArtwork["9-3442"],
        ],
      },
    ],
  },
};
