import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-lawrence-township-april-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-lawrence-township-april-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-lawrence-township-april-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-lawrence-township-april-2023",
  title: "A Stylish Colonial with a Sunroom — Lawrence Township",
  description:
    "Real estate photography of a colonial home in Lawrence Township, NJ, with a white kitchen, a vaulted sunroom with a pool table and a brick front porch, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-26",
      source: { system: "hdphotohub", siteId: 937801 },
    },
  ],

  locality: "Lawrence Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Lawrence Township home in April 2023.",
    "The photos show a brick-accented entry, a bright living room, a white kitchen with open shelving and a range hood, and a vaulted sunroom with a pool table.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a green lawn and spring trees in Lawrence Township"),
    image("main", "02-photo-02.jpg", "Brick front porch with a flag and a dark front door"),
    image("main", "03-photo-03.jpg", "Living room with a white sofa and built-in shelves"),
    image("main", "04-photo-04.jpg", "Vaulted sunroom with a pool table and wood ceiling"),
    image("main", "05-photo-05.jpg", "White kitchen with an island, open shelving and stainless-steel appliances"),
    image("main", "06-photo-06.jpg", "Kitchen with a black range hood and pendant lights"),
    image("main", "07-photo-07.jpg", "Hallway with a dark ceiling and a wrought-iron stair railing"),
    image("main", "08-photo-08.jpg", "Bedroom with white bedding, a ceiling fan and windows"),
  ],
};
