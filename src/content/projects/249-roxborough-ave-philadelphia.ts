import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/249-roxborough-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/249-roxborough-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/249-roxborough-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "249-roxborough-ave-philadelphia",
  title: "249 Roxborough Ave, Philadelphia",
  description:
    "Real estate photography of 249 Roxborough Ave, a brick twin with a front porch and bay windows in Philadelphia, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-03",
      source: { system: "hdphotohub", siteId: 784608 },
    },
  ],

  address: "249 Roxborough Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 249 Roxborough Ave in November 2022.",
    "The photos show a brick porch-front twin, hardwood floors and a staircase, a kitchen with a breakfast bar and bright bedrooms with bay windows.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick twin home with a front porch"),
    image("main", "02-photo-02.jpg", "Living room with hardwood floors and a staircase"),
    image("main", "03-photo-03.jpg", "Kitchen with a breakfast bar and stools"),
    image("main", "04-photo-04.jpg", "White kitchen cabinets with an arched doorway"),
    image("main", "05-photo-05.jpg", "Bedroom with a bay window"),
    image("main", "06-photo-06.jpg", "Bedroom with grey carpet and windows"),
    image("main", "07-photo-07.jpg", "Bedroom with a ceiling fan and closet"),
    image("main", "08-photo-08.jpg", "Street view of the brick home and porch"),
  ],
};
