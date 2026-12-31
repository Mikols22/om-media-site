import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/42-kitchell-rd-morristown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/42-kitchell-rd-morristown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/42-kitchell-rd-morristown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "42-kitchell-rd-morristown",
  title: "42 Kitchell Rd, Morristown",
  description:
    "Real estate photography of 42 Kitchell Rd, a colonial with a chef's kitchen and stone patio on parklike grounds in Morristown, NJ, listed by Jon Buryk and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-25",
      source: { system: "hdphotohub", siteId: 303598 },
    },
  ],

  address: "42 Kitchell Rd, Morristown, NJ",
  locality: "Morristown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jon Buryk",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Morristown listing in June 2021. The photos show the home behind a striped lawn, a kitchen with a professional range and island, elegant living spaces and a stone patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home behind a freshly striped lawn"),
    image("main", "02-photo-02.jpg", "Living room with a built-in bar cabinet and French doors"),
    image("main", "03-photo-03.jpg", "Kitchen with a professional range and island"),
    image("main", "04-photo-04.jpg", "Sitting room with green walls and a pendant light"),
    image("main", "05-photo-05.jpg", "Hallway view to a dining area"),
    image("main", "06-photo-06.jpg", "Decorative ceiling medallion and pendant"),
    image("main", "07-photo-07.jpg", "Home behind mature trees and lawn"),
    image("main", "08-photo-08.jpg", "Stone patio with a white railing"),
  ],
};
