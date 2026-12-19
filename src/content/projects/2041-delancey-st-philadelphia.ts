import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2041-delancey-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2041-delancey-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2041-delancey-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2041-delancey-st-philadelphia",
  title: "2041 Delancey St, Philadelphia",
  description:
    "A restored Rittenhouse townhouse on Delancey Street — a marble foyer, a pale green dining room, a stone kitchen, a panelled library and an elevator.",
  type: "Real Estate",

  shoots: [
    {
      id: "crm-2026-05",
      label: "May 2026",
      date: "2026-05-07",
      source: { system: "crm", projectId: "cmo938k7o0005kv04n3a9huep" },
    },
    {
      id: "main",
      date: "2024-12-09",
      source: { system: "hdphotohub", siteId: 1870528 },
    },
  ],

  address: "2041 Delancey St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A grand city townhouse restored floor by floor: a marble foyer and curving stair, tall rooms with original plasterwork, a kitchen in stone and timber with open shelves, a panelled library, and bedrooms with their own fireplaces. The styling is rich, and the photographs are lit to keep the colour and the shadows.",
  ],

  images: [
    image("crm-2026-05", "01-photo-01.jpg", "2041 Delancey St, Philadelphia — photo 1"),
    image("crm-2026-05", "02-photo-02.jpg", "2041 Delancey St, Philadelphia — photo 2"),
    image("crm-2026-05", "03-photo-03.jpg", "2041 Delancey St, Philadelphia — photo 3"),
    image("crm-2026-05", "04-photo-04.jpg", "2041 Delancey St, Philadelphia — photo 4"),
    image("crm-2026-05", "05-photo-05.jpg", "2041 Delancey St, Philadelphia — photo 5"),
    image("crm-2026-05", "06-photo-06.jpg", "2041 Delancey St, Philadelphia — photo 6"),
    image("crm-2026-05", "07-photo-07.jpg", "2041 Delancey St, Philadelphia — photo 7"),
    image("main", "01-foyer.jpg", "The marble foyer and stair"),
    image("main", "02-living-room.jpg", "The living room"),
    image("main", "03-dining.jpg", "The dining room in pale green"),
    image("main", "04-kitchen.jpg", "The kitchen and its open shelves"),
    image("main", "05-kitchen-wide.jpg", "The kitchen and its marble hood"),
    image("main", "06-family-room.jpg", "The family room"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom and fireplace"),
    image("main", "08-library.jpg", "The panelled library"),
    image("main", "09-den.jpg", "The den in teal velvet"),
    image("main", "10-bedroom.jpg", "A bedroom"),
  ],
};
