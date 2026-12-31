import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2810-s-darien-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2810-s-darien-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2810-s-darien-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2810-s-darien-st-philadelphia",
  title: "2810 S Darien St, Philadelphia",
  description:
    "Real estate photography of 2810 S Darien St, a brick home with a grey kitchen and back patio in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-08",
      source: { system: "hdphotohub", siteId: 313274 },
    },
  ],

  address: "2810 S Darien St, Philadelphia, PA",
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
    "OM Media photographed this Philadelphia listing in July 2021. The photos show a back patio with an above-ground pool, a grey kitchen with a quartz island, a living room with leather seating and a finished lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Back patio with an above-ground pool and red umbrella"),
    image("main", "02-photo-02.jpg", "Brick home with a landscaped rear yard"),
    image("main", "03-photo-03.jpg", "Dining area with a wood table and grey kitchen"),
    image("main", "04-photo-04.jpg", "Grey kitchen with a quartz island and pendant lights"),
    image("main", "05-photo-05.jpg", "Living room with leather sofas and a ceiling fan"),
    image("main", "06-photo-06.jpg", "Bedroom with a loft bed"),
    image("main", "07-photo-07.jpg", "Bedroom with a ceiling fan and wood bed"),
    image("main", "08-photo-08.jpg", "Finished lower level with a sectional sofa"),
  ],
};
