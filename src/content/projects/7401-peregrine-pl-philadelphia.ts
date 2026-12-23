import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7401-peregrine-pl-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7401-peregrine-pl-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7401-peregrine-pl-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7401-peregrine-pl-philadelphia",
  title: "7401 Peregrine Pl, Philadelphia",
  description:
    "Real estate photography of 7401 Peregrine Pl, a brick home with a garage and nearby open green space in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2024",
      date: "2024-01-26",
      source: { system: "hdphotohub", siteId: 1281892 },
    },
  ],

  address: "7401 Peregrine Pl, Philadelphia, PA",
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
    "OM Media photographed 7401 Peregrine Pl in January 2024.",
    "The photos show a brick home on a corner, a side yard, a spacious living area, a dining room with a wood table, a bath, a green-walled laundry and family room, and a wide open field nearby.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick home with a garage on a corner"),
    image("main", "02-photo-02.jpg", "Side yard beside the brick home"),
    image("main", "03-photo-03.jpg", "Living area with a television and play space"),
    image("main", "04-photo-04.jpg", "Dining room with a wood table and hutch"),
    image("main", "05-photo-05.jpg", "Bathroom with an ocean mural"),
    image("main", "06-photo-06.jpg", "Laundry area with green walls"),
    image("main", "07-photo-07.jpg", "Family room with green walls"),
    image("main", "08-photo-08.jpg", "Open grassy field near the home"),
  ],
};
