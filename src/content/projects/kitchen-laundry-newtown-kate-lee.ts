import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-laundry-newtown-kate-lee";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-laundry-newtown-kate-lee/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-laundry-newtown-kate-lee.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "kitchen-laundry-newtown-kate-lee",
  title: "A Kitchen and Laundry — Newtown",
  description:
    "A white kitchen, laundry and den in Newtown by Kate Lee Designs.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-18",
      source: { system: "hdphotohub", siteId: 1071981 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kate Lee",
      role: "Interior Designer",
      company: "Kate Lee Designs",
    },
  ],

  intro: [
    "Practical rooms made beautiful: a white kitchen with natural oak, a laundry with storage and a leather-chaired den.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Kitchen and Laundry — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "A Kitchen and Laundry — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "A Kitchen and Laundry — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "A Kitchen and Laundry — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "A Kitchen and Laundry — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "A Kitchen and Laundry — Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "A Kitchen and Laundry — Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "A Kitchen and Laundry — Newtown — photo 8"),
  ],
};
