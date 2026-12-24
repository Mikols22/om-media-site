import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/100-haws-ln-flourtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/100-haws-ln-flourtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/100-haws-ln-flourtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "100-haws-ln-flourtown",
  title: "100 Haws Ln, Flourtown",
  description:
    "Real estate photography of 100 Haws Ln, a brick cape-style home with a sunroom and a landscaped patio in Flourtown, PA, listed by Rebecca Morley and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-01",
      source: { system: "hdphotohub", siteId: 1097421 },
    },
  ],

  address: "100 Haws Ln, Flourtown, PA",
  locality: "Flourtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Rebecca Morley",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 100 Haws Ln in September 2023.",
    "The photos show a brick home with dormers on a green lawn, an aerial view of the lot, a living room with a fireplace and leather sofa, a playroom, a laundry room, a sunroom and a stone patio garden.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick home with dormers on a green lawn"),
    image("main", "02-photo-02.jpg", "Aerial view of the home among trees"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace and leather sofa"),
    image("main", "04-photo-04.jpg", "Playroom with a ceiling fan and train table"),
    image("main", "05-photo-05.jpg", "Laundry room with machines and a door"),
    image("main", "06-photo-06.jpg", "Sunroom with windows and wood floors"),
    image("main", "07-photo-07.jpg", "Front lawn and home on a sunny day"),
    image("main", "08-photo-08.jpg", "Stone patio garden behind the home"),
  ],
};
