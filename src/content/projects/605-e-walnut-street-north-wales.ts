import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/605-e-walnut-street-north-wales";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/605-e-walnut-street-north-wales/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/605-e-walnut-street-north-wales.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "605-e-walnut-street-north-wales",
  title: "605 E Walnut Street, North Wales",
  description:
    "Real estate photography of 605 E Walnut Street, a refreshed brick twin with a new kitchen and bright rooms in North Wales, PA, listed by Katy Keyes and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-01",
      source: { system: "hdphotohub", siteId: 1388700 },
    },
  ],

  address: "605 E Walnut Street, North Wales, PA",
  locality: "North Wales, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katy Keyes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 605 E Walnut Street in April 2024.",
    "The photos show a brick home with a front porch, bright rooms with wood-look floors, a white staircase, an updated kitchen with stainless appliances and a fenced backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick home with a front porch"),
    image("main", "02-photo-02.jpg", "Bright room with wood-look floors and windows"),
    image("main", "03-photo-03.jpg", "Room with a white staircase and chandelier"),
    image("main", "04-photo-04.jpg", "Kitchen with white cabinets and stainless appliances"),
    image("main", "05-photo-05.jpg", "Bathroom with a dark vanity and white fixtures"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and windows"),
    image("main", "07-photo-07.jpg", "Upstairs hallway with white doors"),
    image("main", "08-photo-08.jpg", "Rear of the home with a fenced yard"),
  ],
};
