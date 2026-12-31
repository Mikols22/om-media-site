import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1234-hamilton-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1234-hamilton-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1234-hamilton-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1234-hamilton-st-philadelphia",
  title: "1234 Hamilton St, Philadelphia",
  description:
    "Real estate photography of 1234 Hamilton St, a loft in a converted brick building with exposed brick and timber beams in Philadelphia, PA, listed by Jason Kravitz and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-01",
      source: { system: "hdphotohub", siteId: 306728 },
    },
  ],

  address: "1234 Hamilton St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in July 2021. The photos show open loft spaces with exposed brick, timber ceilings and big factory windows, a stainless kitchen and the red-brick building outside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Loft room with an exposed brick wall and big window"),
    image("main", "02-photo-02.jpg", "Bathroom with a stacked washer and dryer"),
    image("main", "03-photo-03.jpg", "Open loft with timber ceiling beams and exposed brick"),
    image("main", "04-photo-04.jpg", "White tub and shower"),
    image("main", "05-photo-05.jpg", "Kitchen with stainless appliances and a steel prep table"),
    image("main", "06-photo-06.jpg", "Red-brick converted building with gardens"),
    image("main", "07-photo-07.jpg", "Loft room with a timber column and hardwood floors"),
    image("main", "08-photo-08.jpg", "Loft with exposed brick and tall windows"),
  ],
};
