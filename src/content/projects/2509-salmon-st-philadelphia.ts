import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2509-salmon-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2509-salmon-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2509-salmon-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2509-salmon-st-philadelphia",
  title: "2509 Salmon St, Philadelphia",
  description:
    "Real estate photography of 2509 Salmon St, a renovated brick rowhome with a garage and an ornate iron staircase in Philadelphia, PA, listed by Sky Kiziltug and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-01",
      source: { system: "hdphotohub", siteId: 432222 },
    },
  ],

  address: "2509 Salmon St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sky Kiziltug",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2509 Salmon St for Sky Kiziltug in December 2021. The listing shows a red-brick rowhome with a garage, an open living area with wood-look floors, a kitchen with stainless appliances and a staircase with a decorative iron railing.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Garage with exposed brick walls and an open door"),
    image("main", "02-photo-02.jpg", "Kitchen with stainless appliances and dark wood-look floors"),
    image("main", "03-photo-03.jpg", "Open living area with a staircase and wood-look floors"),
    image("main", "04-photo-04.jpg", "Staircase with a decorative black iron railing"),
    image("main", "05-photo-05.jpg", "Bedroom with carpet and a ceiling fan"),
    image("main", "06-photo-06.jpg", "Bedroom with carpet, two windows and a ceiling fan"),
    image("main", "07-photo-07.jpg", "Built-in shelving niche and desk"),
    image("main", "08-photo-08.jpg", "Red-brick rowhome on Salmon St"),
  ],
};
