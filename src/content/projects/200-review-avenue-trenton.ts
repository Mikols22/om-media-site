import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/200-review-avenue-trenton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/200-review-avenue-trenton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/200-review-avenue-trenton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "200-review-avenue-trenton",
  title: "200 Review Avenue, Trenton",
  description:
    "Real estate photography of 200 Review Avenue, a white colonial with a refreshed kitchen and hardwood floors throughout in Trenton, NJ, listed by Beth Danese.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-04",
      source: { system: "hdphotohub", siteId: 258704 },
    },
  ],

  address: "200 Review Avenue, Trenton, NJ",
  locality: "Trenton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 200 Review Avenue in Trenton in May 2021.",
    "A white colonial with a garage and spring blooms, a kitchen with a black range, arched doorways and bright rooms with hardwood floors stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial with a garage and flowering trees"),
    image("main", "02-photo-02.jpg", "Backyard lawn surrounded by greenery"),
    image("main", "03-photo-03.jpg", "Kitchen with white cabinets and a black range"),
    image("main", "04-photo-04.jpg", "Dining room with a chandelier and arched doorway"),
    image("main", "05-photo-05.jpg", "Living room with hardwood floors and staircase"),
    image("main", "06-photo-06.jpg", "Empty bedroom with hardwood floors and a window"),
    image("main", "07-photo-07.jpg", "Bathroom with a white vanity and tub"),
    image("main", "08-photo-08.jpg", "Bedroom with a ceiling fan and hardwood floors"),
  ],
};
