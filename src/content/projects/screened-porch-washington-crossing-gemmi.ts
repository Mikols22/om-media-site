import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/screened-porch-washington-crossing-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/screened-porch-washington-crossing-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/screened-porch-washington-crossing-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "screened-porch-washington-crossing-gemmi",
  title: "A Screened Porch — Washington Crossing",
  description:
    "A screened porch and outdoor kitchen in Washington Crossing by Gemmi Construction.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-23",
      source: { system: "hdphotohub", siteId: 444343 },
    },
  ],

  locality: "Washington Crossing, PA",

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
    "Outdoor living done properly: a screened room with a dining table, a grill station and a beadboard ceiling.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Screened Porch — Washington Crossing — photo 1"),
    image("main", "02-photo-02.jpg", "A Screened Porch — Washington Crossing — photo 2"),
    image("main", "03-photo-03.jpg", "A Screened Porch — Washington Crossing — photo 3"),
    image("main", "04-photo-04.jpg", "A Screened Porch — Washington Crossing — photo 4"),
    image("main", "05-photo-05.jpg", "A Screened Porch — Washington Crossing — photo 5"),
    image("main", "06-photo-06.jpg", "A Screened Porch — Washington Crossing — photo 6"),
  ],
};
