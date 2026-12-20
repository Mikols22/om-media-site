import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/black-farmhouse-hatfield";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/black-farmhouse-hatfield/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/black-farmhouse-hatfield.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "black-farmhouse-hatfield",
  title: "A Bold Black Modern Farmhouse — Hatfield",
  description:
    "Architectural photography of a bold black modern farmhouse in Hatfield, PA by Worthington & Shagen — board-and-batten cladding, white oak interiors and a wildflower meadow.",
  type: "Commercial",

  shoots: [
    {
      id: "crm-2026-08",
      label: "August 2026",
      date: "2026-08-28",
      source: { system: "crm", projectId: "cmnnbtpfy01983mnpjvfb18zx" },
    },
    {
      id: "main",
      label: "December 2025",
      date: "2025-12-12",
      source: { system: "hdphotohub", siteId: 2710557 },
    },
    {
      id: "s2576597",
      label: "November 2025",
      date: "2025-11-14",
      source: { system: "hdphotohub", siteId: 2576597 },
    },
  ],

  locality: "Hatfield, PA",

  industries: ["commercial", "architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Worthington & Shagen",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Worthington & Shagen farmhouse three times, from November 2025 to August 2026.",
    "Black board-and-batten cladding stands out against green lawn and wildflowers, while inside, white oak, blue cabinetry and bright baths keep it warm and modern.",
  ],

  images: [
    image("crm-2026-08", "01-photo-01.jpg", "Black modern farmhouse in Hatfield under a blue sky"),
    image("crm-2026-08", "02-photo-02.jpg", "Entry hall with a white oak stair"),
    image("crm-2026-08", "03-photo-03.jpg", "Kitchen with white oak cabinetry and blue lower cabinets"),
    image("crm-2026-08", "04-photo-04.jpg", "Bright shower with a window"),
    image("crm-2026-08", "05-photo-05.jpg", "Bath with a floating oak vanity"),
    image("crm-2026-08", "06-photo-06.jpg", "Black board-and-batten farmhouse with gardens"),
    image("crm-2026-08", "07-photo-07.jpg", "Front of the black farmhouse across the lawn"),
    image("crm-2026-08", "08-photo-08.jpg", "Black farmhouse elevation with a wide porch"),
    image("crm-2026-08", "09-photo-09.jpg", "Covered entry with warm wood soffit"),
    image("crm-2026-08", "10-photo-10.jpg", "Farmhouse rising above a wildflower meadow"),
    image("main", "01-photo-01.jpg", "Black modern farmhouse with landscaped lawn"),
    image("main", "02-photo-02.jpg", "Gable end of the black farmhouse in sunlight"),
    image("main", "03-photo-03.jpg", "Bright kitchen with pendant lights and island seating"),
    image("main", "04-photo-04.jpg", "Mudroom with white oak hooks and bench"),
    image("main", "05-photo-05.jpg", "Glass-walled shower with a window"),
    image("main", "06-photo-06.jpg", "Floating oak vanity with a black mirror"),
    image("main", "07-photo-07.jpg", "White bath with oak vanity"),
    image("main", "08-photo-08.jpg", "Black farmhouse front elevation"),
    image("s2576597", "01-photo-01.jpg", "Black farmhouse and lawn from the corner"),
    image("s2576597", "02-photo-02.jpg", "Gable and dormer of the farmhouse"),
    image("s2576597", "03-photo-03.jpg", "Kitchen island with stools under pendant lights"),
    image("s2576597", "04-photo-04.jpg", "Tall oak pantry cabinets beside the kitchen"),
    image("s2576597", "05-photo-05.jpg", "Mudroom lockers in white oak and white"),
    image("s2576597", "06-photo-06.jpg", "Black-framed mirror over the vanity"),
    image("s2576597", "07-photo-07.jpg", "Shower and vanity in the primary bath"),
    image("s2576597", "08-photo-08.jpg", "Farmhouse front with a deep porch"),
  ],
};
