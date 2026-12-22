import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/c1-zoning-jamison";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/c1-zoning-jamison/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/c1-zoning-jamison.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "c1-zoning-jamison",
  title: "A Commercial Property — Jamison",
  description:
    "Real estate photography of a commercial property with C1 zoning in Jamison, PA, including office space and drone views of the site, listed by Lisa Povlow and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2024",
      date: "2024-07-15",
      source: { system: "hdphotohub", siteId: 1592309 },
    },
  ],

  address: "C1 ZONING***, Jamison, PA",
  locality: "Jamison, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Jamison commercial property in July 2024.",
    "The photos show aerial views of the site and nearby roads, an office with a conference table, a kitchen, a dining hall, a brick building and the lot.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the commercial area and surrounding roads"),
    image("main", "02-photo-02.jpg", "Aerial view along the main road and nearby buildings"),
    image("main", "03-photo-03.jpg", "Office with a conference table and wood floors"),
    image("main", "04-photo-04.jpg", "Hallway and kitchen area with wood cabinets"),
    image("main", "05-photo-05.jpg", "Dining hall with tables, chairs and a beamed ceiling"),
    image("main", "06-photo-06.jpg", "Aerial view of the property beside open fields"),
    image("main", "07-photo-07.jpg", "Brick building with a covered entry and lawn"),
    image("main", "08-photo-08.jpg", "Aerial view of the parking lot with vehicles"),
  ],
};
