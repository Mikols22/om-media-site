import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/16-susanna-way-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/16-susanna-way-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/16-susanna-way-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "16-susanna-way-newtown",
  title: "16 Susanna Way, Newtown",
  description:
    "Real estate photography of 16 Susanna Way, a stone-front colonial with a two-car garage in Newtown, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-06",
      source: { system: "hdphotohub", siteId: 1708821 },
    },
  ],

  address: "16 Susanna Way, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 16 Susanna Way in September 2024.",
    "The photos show a stone-front colonial on a green lawn, a home office, a dining room with a chandelier and built-in hutch, a breakfast area, a soaking-tub bath and a sunny yellow bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-front colonial with a two-car garage and lawn"),
    image("main", "02-photo-02.jpg", "Home office with a desk and patterned curtains"),
    image("main", "03-photo-03.jpg", "Dining room with blue walls, a chandelier and a hutch"),
    image("main", "04-photo-04.jpg", "Powder room with a pedestal sink"),
    image("main", "05-photo-05.jpg", "Breakfast area with a wood table and French doors"),
    image("main", "06-photo-06.jpg", "Bathroom with a soaking tub beneath a window"),
    image("main", "07-photo-07.jpg", "Bedroom with yellow walls and a ceiling fan"),
    image("main", "08-photo-08.jpg", "Rear of the home with a lawn"),
  ],
};
