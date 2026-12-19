import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2-northfield-ct-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2-northfield-ct-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2-northfield-ct-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2-northfield-ct-lambertville",
  title: "2 Northfield Ct, Lambertville",
  description:
    "2 Northfield Ct in Lambertville — listing photography for Revi Haviv, April 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-21",
      source: { system: "hdphotohub", siteId: 936354 },
    },
  ],

  address: "2 Northfield Ct, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Revi Haviv's listing in April 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2 Northfield Ct, Lambertville — photo 1"),
    image("main", "02-photo-02.jpg", "2 Northfield Ct, Lambertville — photo 2"),
    image("main", "03-photo-03.jpg", "2 Northfield Ct, Lambertville — photo 3"),
    image("main", "04-photo-04.jpg", "2 Northfield Ct, Lambertville — photo 4"),
    image("main", "05-photo-05.jpg", "2 Northfield Ct, Lambertville — photo 5"),
    image("main", "06-photo-06.jpg", "2 Northfield Ct, Lambertville — photo 6"),
    image("main", "07-photo-07.jpg", "2 Northfield Ct, Lambertville — photo 7"),
    image("main", "08-photo-08.jpg", "2 Northfield Ct, Lambertville — photo 8"),
  ],
};
