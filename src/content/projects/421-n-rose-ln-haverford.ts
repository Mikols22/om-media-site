import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/421-n-rose-ln-haverford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/421-n-rose-ln-haverford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/421-n-rose-ln-haverford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "421-n-rose-ln-haverford",
  title: "421 N Rose Ln, Haverford",
  description:
    "Real estate photography of 421 N Rose Ln, a stately home with a covered stone patio and mature gardens in Haverford, PA, listed by Cary Simons.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-11",
      source: { system: "hdphotohub", siteId: 269330 },
    },
  ],

  address: "421 N Rose Ln, Haverford, PA",
  locality: "Haverford, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 421 N Rose Ln in Haverford in June 2021.",
    "A stately facade framed by greenery, a soaking tub with garden views, an outdoor dining room on a stone patio and lush landscaping stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stately home partly hidden behind mature trees and gardens"),
    image("main", "02-photo-02.jpg", "Bathroom detail with a stone counter and wall-mounted faucet"),
    image("main", "03-photo-03.jpg", "Sunlit living room with light sofas and wood built-ins"),
    image("main", "04-photo-04.jpg", "Bathroom with a soaking tub beneath large windows"),
    image("main", "05-photo-05.jpg", "Covered stone patio with a wood dining table"),
    image("main", "06-photo-06.jpg", "Bathroom with a farmhouse-style sink and grey panelled walls"),
    image("main", "07-photo-07.jpg", "Bright sitting room with an armchair"),
    image("main", "08-photo-08.jpg", "Rear of the home among lush trees and plantings"),
  ],
};
