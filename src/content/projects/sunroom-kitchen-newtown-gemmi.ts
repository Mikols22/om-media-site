import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/sunroom-kitchen-newtown-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/sunroom-kitchen-newtown-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/sunroom-kitchen-newtown-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "sunroom-kitchen-newtown-gemmi",
  title: "A Sunroom and Kitchen — Newtown",
  description:
    "A sunroom and kitchen in Newtown by Gemmi Construction, with interiors by Bare Root Designs.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-15",
      source: { system: "hdphotohub", siteId: 662777 },
    },
    {
      id: "s643129",
      label: "July 2022",
      date: "2022-07-01",
      source: { system: "hdphotohub", siteId: 643129 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
    {
      name: "Nancy Gracia",
      role: "Interior Designer",
      company: "Bare Root Designs",
    },
  ],

  intro: [
    "A bright sunroom with a window seat and a light kitchen, finished with Nancy Gracia's styling.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Sunroom and Kitchen — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "A Sunroom and Kitchen — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "A Sunroom and Kitchen — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "A Sunroom and Kitchen — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "A Sunroom and Kitchen — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "A Sunroom and Kitchen — Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "A Sunroom and Kitchen — Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "A Sunroom and Kitchen — Newtown — photo 8"),
    image("s643129", "01-photo-01.jpg", "A Sunroom and Kitchen — Newtown — photo 1"),
    image("s643129", "02-photo-02.jpg", "A Sunroom and Kitchen — Newtown — photo 2"),
    image("s643129", "03-photo-03.jpg", "A Sunroom and Kitchen — Newtown — photo 3"),
    image("s643129", "04-photo-04.jpg", "A Sunroom and Kitchen — Newtown — photo 4"),
    image("s643129", "05-photo-05.jpg", "A Sunroom and Kitchen — Newtown — photo 5"),
    image("s643129", "06-photo-06.jpg", "A Sunroom and Kitchen — Newtown — photo 6"),
    image("s643129", "07-photo-07.jpg", "A Sunroom and Kitchen — Newtown — photo 7"),
    image("s643129", "08-photo-08.jpg", "A Sunroom and Kitchen — Newtown — photo 8"),
  ],
};
