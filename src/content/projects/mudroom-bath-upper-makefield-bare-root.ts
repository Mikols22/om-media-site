import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/mudroom-bath-upper-makefield-bare-root";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/mudroom-bath-upper-makefield-bare-root/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/mudroom-bath-upper-makefield-bare-root.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "mudroom-bath-upper-makefield-bare-root",
  title: "A Mudroom and Bath — Upper Makefield",
  description:
    "A mudroom, a timber-beamed living room and a bath in Upper Makefield by Bare Root Designs.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-26",
      source: { system: "hdphotohub", siteId: 355745 },
    },
  ],

  locality: "Upper Makefield, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nancy Gracia",
      role: "Interior Designer",
      company: "Bare Root Designs",
    },
  ],

  intro: [
    "Practical rooms with natural materials: open cubbies, reclaimed beams and a clean white bath.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Mudroom and Bath — Upper Makefield — photo 1"),
    image("main", "02-photo-02.jpg", "A Mudroom and Bath — Upper Makefield — photo 2"),
    image("main", "03-photo-03.jpg", "A Mudroom and Bath — Upper Makefield — photo 3"),
    image("main", "04-photo-04.jpg", "A Mudroom and Bath — Upper Makefield — photo 4"),
    image("main", "05-photo-05.jpg", "A Mudroom and Bath — Upper Makefield — photo 5"),
    image("main", "06-photo-06.jpg", "A Mudroom and Bath — Upper Makefield — photo 6"),
    image("main", "07-photo-07.jpg", "A Mudroom and Bath — Upper Makefield — photo 7"),
    image("main", "08-photo-08.jpg", "A Mudroom and Bath — Upper Makefield — photo 8"),
  ],
};
