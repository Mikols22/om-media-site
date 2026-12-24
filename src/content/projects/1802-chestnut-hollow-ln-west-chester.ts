import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1802-chestnut-hollow-ln-west-chester";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1802-chestnut-hollow-ln-west-chester/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1802-chestnut-hollow-ln-west-chester.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1802-chestnut-hollow-ln-west-chester",
  title: "1802 Chestnut Hollow Ln, West Chester",
  description:
    "Real estate photography of 1802 Chestnut Hollow Ln, a country home with a glass sunroom and a spa-style bath in West Chester, PA, listed by Mark Hildebrand and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-09",
      source: { system: "hdphotohub", siteId: 1155577 },
    },
  ],

  address: "1802 Chestnut Hollow Ln, West Chester, PA",
  locality: "West Chester, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mark Hildebrand",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1802 Chestnut Hollow Ln in October 2023.",
    "The photos show the home on rolling lawns among trees, a glass-roofed sunroom dining area, a kitchen with a wood ceiling and brick floor, a bath with a glass shower, a bright bedroom and a large rear deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home on a hillside lawn surrounded by trees"),
    image("main", "02-photo-02.jpg", "Wide lawn leading to the home"),
    image("main", "03-photo-03.jpg", "Glass-roofed sunroom with a dining table"),
    image("main", "04-photo-04.jpg", "Kitchen and family room with a wood ceiling and brick floor"),
    image("main", "05-photo-05.jpg", "Bathroom with a soaking tub and glass shower under arched windows"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and green rug"),
    image("main", "07-photo-07.jpg", "Rear deck along the back of the home"),
    image("main", "08-photo-08.jpg", "Pond and landscaped grounds surrounded by trees"),
  ],
};
