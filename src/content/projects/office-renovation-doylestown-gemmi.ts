import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/office-renovation-doylestown-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/office-renovation-doylestown-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/office-renovation-doylestown-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "office-renovation-doylestown-gemmi",
  title: "A Renovated Office Building — Doylestown",
  description:
    "Photography of a renovated brick office building in Doylestown, PA, by Gemmi Construction, with a new kitchen and bright finished rooms, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-08",
      source: { system: "hdphotohub", siteId: 474517 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown office renovation for John Gemmi of Gemmi Construction in February 2022. The photos show the red brick exterior and a crisp interior of white walls, wood-look floors and a kitchen with stainless appliances and black counters.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red brick office building with a parking lot and tall evergreens"),
    image("main", "02-photo-02.jpg", "Brick facade with a long covered walkway"),
    image("main", "03-photo-03.jpg", "Powder room with a black-framed mirror and black counter"),
    image("main", "04-photo-04.jpg", "White kitchen with stainless appliances and black counters"),
    image("main", "05-photo-05.jpg", "White staircase with wood treads beside a stainless refrigerator"),
    image("main", "06-photo-06.jpg", "Deep-set window looking out to trees"),
    image("main", "07-photo-07.jpg", "White hallway with wood-look flooring"),
    image("main", "08-photo-08.jpg", "Empty white office with a window and ceiling fan"),
  ],
};
