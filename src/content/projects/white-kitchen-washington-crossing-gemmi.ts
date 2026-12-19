import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/white-kitchen-washington-crossing-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/white-kitchen-washington-crossing-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/white-kitchen-washington-crossing-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "white-kitchen-washington-crossing-gemmi",
  title: "A White Kitchen — Washington Crossing",
  description:
    "A white kitchen with a dark island in Washington Crossing by Gemmi Construction, with a brick fireplace and new stair.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-16",
      source: { system: "hdphotohub", siteId: 509671 },
    },
  ],

  locality: "Washington Crossing, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "A bright kitchen with a black island, opening to a breakfast room and a family room with a brick hearth.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A White Kitchen — Washington Crossing — photo 1"),
    image("main", "02-photo-02.jpg", "A White Kitchen — Washington Crossing — photo 2"),
    image("main", "03-photo-03.jpg", "A White Kitchen — Washington Crossing — photo 3"),
    image("main", "04-photo-04.jpg", "A White Kitchen — Washington Crossing — photo 4"),
    image("main", "05-photo-05.jpg", "A White Kitchen — Washington Crossing — photo 5"),
    image("main", "06-photo-06.jpg", "A White Kitchen — Washington Crossing — photo 6"),
    image("main", "07-photo-07.jpg", "A White Kitchen — Washington Crossing — photo 7"),
    image("main", "08-photo-08.jpg", "A White Kitchen — Washington Crossing — photo 8"),
  ],
};
