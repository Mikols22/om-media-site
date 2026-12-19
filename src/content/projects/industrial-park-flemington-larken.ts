import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/industrial-park-flemington-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/industrial-park-flemington-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/industrial-park-flemington-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "industrial-park-flemington-larken",
  title: "Industrial Park — Flemington",
  description:
    "A new flex-industrial park in Flemington for Larken Associates — the buildings from the air, the glass office corners, and the warehouse space inside.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-06-06",
      source: { system: "hdphotohub", siteId: 2276044 },
    },
  ],

  locality: "Flemington, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Aerial photography", "Commercial real estate photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "Industrial buildings are leased on numbers, but the photographs still decide who picks up the phone. The aerials give the site plan in one frame — how many buildings, how much parking, how close the highway is — and the ground-level frames show the things a tenant asks about: the glass office corner, the drive-in doors and the loading docks.",
    "Inside, the warehouse bays are empty and very large, so they are shot from the corner with the full ceiling height in frame, and the office suites are kept bright and plain to show they are ready to move into.",
  ],

  images: [
    image("main", "01-park-aerial.jpg", "The park from the air, farmland behind"),
    image("main", "02-aerial-front.jpg", "The buildings and their loading courts from above"),
    image("main", "03-frontage.jpg", "The frontage of one building"),
    image("main", "04-office-corner.jpg", "A glazed office corner on one building"),
    image("main", "05-building.jpg", "A building and its landscaped entrance"),
    image("main", "06-entrance.jpg", "A tenant entrance under a blue canopy"),
    image("main", "07-loading-docks.jpg", "Loading docks and steel stair"),
    image("main", "08-warehouse.jpg", "An empty warehouse bay"),
    image("main", "09-warehouse-wide.jpg", "A warehouse bay from the corner"),
    image("main", "10-office.jpg", "An office suite with a window to the trees"),
  ],
};
