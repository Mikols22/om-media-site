import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/301-laurel-ln-haverford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/301-laurel-ln-haverford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/301-laurel-ln-haverford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "301-laurel-ln-haverford",
  title: "301 Laurel Ln, Haverford",
  description:
    "Real estate photography of 301 Laurel Ln, a stone Tudor-style home with a modern kitchen and classic details in Haverford, PA, listed by Lavinia Smerconish and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-21",
      source: { system: "hdphotohub", siteId: 2222607 },
    },
  ],

  address: "301 Laurel Ln, Haverford, PA",
  locality: "Haverford, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 301 Laurel Ln in Haverford in May 2025.",
    "The photos show the stone façade with a copper-roofed entry, a curving staircase with a lantern, an open kitchen with a dark wood island, a spacious bedroom and a book-lined family room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry hall with a dark wood door, lantern and curving white staircase"),
    image("main", "02-photo-02.jpg", "Open kitchen with a dark wood island, white cabinets and dining area"),
    image("main", "03-photo-03.jpg", "Large bedroom with a Persian rug, upholstered bed and armchairs"),
    image("main", "04-photo-04.jpg", "Family room with leather seating and a dark bookcase"),
    image("main", "05-photo-05.jpg", "Curving staircase with a wood handrail and hanging lantern"),
    image("main", "06-photo-06.jpg", "Arched wood front door set in stone"),
    image("main", "07-photo-07.jpg", "Stone and shingle side elevation with a copper roof over the entry"),
    image("main", "08-photo-08.jpg", "Stone Tudor-style façade with a front lawn and terrace"),
  ],
};
