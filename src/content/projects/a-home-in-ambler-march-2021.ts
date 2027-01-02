import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-ambler-march-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-ambler-march-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-ambler-march-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-ambler-march-2021",
  title: "A Bright Brick Townhome — Ambler",
  description:
    "Photography of a brick-front townhome with a two-sided fireplace, hardwood floors and a cherry-cabinet kitchen in Ambler, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-20",
      source: { system: "hdphotohub", siteId: 230427 },
    },
  ],

  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Ambler townhome in March 2021.",
    "The photos show an open main floor with rich hardwood floors, a stone-faced fireplace, a kitchen with an island and a modern bath.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of brick-front townhomes with garages"),
    image("main", "02-photo-02.jpg", "View from beneath the deck onto the backyard"),
    image("main", "03-photo-03.jpg", "Staircase with white railings and hardwood treads"),
    image("main", "04-photo-04.jpg", "Open living area with a stone-faced fireplace and hardwood floors"),
    image("main", "05-photo-05.jpg", "Dining area with a chandelier and view to the stairs"),
    image("main", "06-photo-06.jpg", "Kitchen with cherry cabinets and a granite island"),
    image("main", "07-photo-07.jpg", "Bedroom with neutral carpet and a ceiling fan"),
    image("main", "08-photo-08.jpg", "Bathroom with a dark double vanity and glass shower"),
  ],
};
