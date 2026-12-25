import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2302-parrish-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2302-parrish-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2302-parrish-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2302-parrish-st-philadelphia",
  title: "2302 Parrish St, Philadelphia",
  description:
    "Real estate photography of 2302 Parrish St, a red-brick Fairmount rowhome with a clawfoot tub, an indoor tree atrium and a roof deck in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-21",
      source: { system: "hdphotohub", siteId: 1012988 },
    },
  ],

  address: "2302 Parrish St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in June 2023.",
    "The photos show an arched grey front door set in red brick, a dining room with fireplace, a white kitchen, a glass atrium with a living tree, a curving wood banister, a clawfoot tub with navy accents and a furnished roof deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-brick façade with arched grey front door"),
    image("main", "02-photo-02.jpg", "Dining room with wood table, chandelier and fireplace"),
    image("main", "03-photo-03.jpg", "White kitchen with stainless appliances"),
    image("main", "04-photo-04.jpg", "Sitting room beside a glass atrium with a tree"),
    image("main", "05-photo-05.jpg", "Curving wood banister and white spindles"),
    image("main", "06-photo-06.jpg", "Bathroom with clawfoot tub and navy wall"),
    image("main", "07-photo-07.jpg", "Bright bedroom with built-in shelves"),
    image("main", "08-photo-08.jpg", "Roof deck with outdoor sofas and umbrella"),
  ],
};
