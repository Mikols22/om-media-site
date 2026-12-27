import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/540-s-11th-st-unit-a-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/540-s-11th-st-unit-a-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/540-s-11th-st-unit-a-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "540-s-11th-st-unit-a-philadelphia",
  title: "540 S 11th St unit a, Philadelphia",
  description:
    "Real estate photography of 540 S 11th St unit A, a brick corner residence in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-29",
      source: { system: "hdphotohub", siteId: 802440 },
    },
  ],

  address: "540 S 11th St unit a, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 540 S 11th St unit A in November 2022.",
    "The photos show the red-brick corner building on a tree-lined street, a dining room with a chandelier and white bathrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-brick corner building on a tree-lined street"),
    image("main", "02-photo-02.jpg", "Brick building and neighboring street view"),
    image("main", "03-photo-03.jpg", "White bathroom with a tub and vanity"),
    image("main", "04-photo-04.jpg", "Bathroom with a wood vanity and toilet"),
    image("main", "05-photo-05.jpg", "Staircase with white walls"),
    image("main", "06-photo-06.jpg", "Dining room with a wood table and chandelier"),
    image("main", "07-photo-07.jpg", "Street corner with autumn trees near the building"),
    image("main", "08-photo-08.jpg", "Neighborhood street with autumn trees and parked cars"),
  ],
};
