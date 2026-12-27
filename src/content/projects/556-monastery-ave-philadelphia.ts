import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/556-monastery-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/556-monastery-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/556-monastery-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "556-monastery-ave-philadelphia",
  title: "556 Monastery Ave, Philadelphia",
  description:
    "Real estate photography of 556 Monastery Ave, a stone twin home with an arched porch and brick fireplace in Philadelphia, PA, listed by Franz Rabauer and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-20",
      source: { system: "hdphotohub", siteId: 794820 },
    },
  ],

  address: "556 Monastery Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Franz Rabauer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 556 Monastery Ave in November 2022.",
    "The photos show a stone facade with an arched entry, a living room with a brick fireplace, a white kitchen with a breakfast bar and a classic blue-tiled bath.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone twin home with a dormer and front garden"),
    image("main", "02-photo-02.jpg", "Stone porch with arched openings and a leaded-glass door"),
    image("main", "03-photo-03.jpg", "Living room with a brick fireplace and arched doorway"),
    image("main", "04-photo-04.jpg", "Staircase and dining area with a pendant light and rug"),
    image("main", "05-photo-05.jpg", "White kitchen with stainless appliances and a breakfast bar"),
    image("main", "06-photo-06.jpg", "Bedroom with hardwood floors and a window"),
    image("main", "07-photo-07.jpg", "Bathroom with blue tile and a white vanity"),
    image("main", "08-photo-08.jpg", "Rear of the home with a yard and stone wall"),
  ],
};
