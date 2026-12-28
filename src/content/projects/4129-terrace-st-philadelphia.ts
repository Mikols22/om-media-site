import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4129-terrace-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4129-terrace-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4129-terrace-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4129-terrace-st-philadelphia",
  title: "4129 Terrace St, Philadelphia",
  description:
    "Real estate photography of 4129 Terrace St, a renovated stone twin with dormer windows in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-26",
      source: { system: "hdphotohub", siteId: 659777 },
    },
  ],

  address: "4129 Terrace St, Philadelphia, PA",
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
    "OM Media photographed 4129 Terrace St in July 2022.",
    "The photos show bright, freshly finished rooms with light wood floors, a grey-and-white kitchen, a wood-look tiled bath, a fenced backyard and a fieldstone facade.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Open living room with light wood floors and a black-railed staircase"),
    image("main", "02-photo-02.jpg", "Kitchen with grey lower cabinets and stainless appliances"),
    image("main", "03-photo-03.jpg", "Bright empty room with a single window"),
    image("main", "04-photo-04.jpg", "Bathroom with wood-look wall tile and a white vanity"),
    image("main", "05-photo-05.jpg", "Fenced backyard behind the home"),
    image("main", "06-photo-06.jpg", "Living room with a ceiling fan and staircase"),
    image("main", "07-photo-07.jpg", "Fieldstone facade with dormer windows"),
    image("main", "08-photo-08.jpg", "Bedroom with white bedding and a wall-mounted TV"),
  ],
};
