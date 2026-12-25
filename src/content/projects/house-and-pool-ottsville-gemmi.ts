import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/house-and-pool-ottsville-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/house-and-pool-ottsville-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/house-and-pool-ottsville-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "house-and-pool-ottsville-gemmi",
  title: "A Pool Terrace and Garden Retreat — Ottsville",
  description:
    "Construction photography of a house in Ottsville, PA, by Gemmi Construction, showing the pool terrace, landscaped gardens and a covered breezeway, with drone views by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-10",
      source: { system: "hdphotohub", siteId: 970506 },
    },
  ],

  locality: "Ottsville, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "OM Media photographed this Ottsville project for Gemmi Construction in May 2023.",
    "The photos show a white home with a slate-grey roof, a rectangular pool with lounge chairs, flowering garden beds beside a pond and a columned breezeway linking the house and garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White home with pool terrace and lawn"),
    image("main", "02-photo-02.jpg", "Home and landscaped grounds from a distance"),
    image("main", "03-photo-03.jpg", "Rectangular pool with black lounge chairs"),
    image("main", "04-photo-04.jpg", "Aerial view of gardens beside a pond"),
    image("main", "05-photo-05.jpg", "Aerial view of pool, terrace and gardens"),
    image("main", "06-photo-06.jpg", "Covered breezeway with columns beside the garage"),
  ],
};
