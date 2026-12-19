import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/73-loretta-cir-richboro";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/73-loretta-cir-richboro/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/73-loretta-cir-richboro.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "73-loretta-cir-richboro",
  title: "73 Loretta Cir, Richboro",
  description:
    "73 Loretta Cir in Richboro — listing photography for Dave Marcolla, October 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-18",
      source: { system: "hdphotohub", siteId: 769201 },
    },
  ],

  address: "73 Loretta Cir, Richboro, PA",
  locality: "Richboro, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Dave Marcolla's listing in October 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "73 Loretta Cir, Richboro — photo 1"),
    image("main", "02-photo-02.jpg", "73 Loretta Cir, Richboro — photo 2"),
    image("main", "03-photo-03.jpg", "73 Loretta Cir, Richboro — photo 3"),
    image("main", "04-photo-04.jpg", "73 Loretta Cir, Richboro — photo 4"),
    image("main", "05-photo-05.jpg", "73 Loretta Cir, Richboro — photo 5"),
    image("main", "06-photo-06.jpg", "73 Loretta Cir, Richboro — photo 6"),
    image("main", "07-photo-07.jpg", "73 Loretta Cir, Richboro — photo 7"),
    image("main", "08-photo-08.jpg", "73 Loretta Cir, Richboro — photo 8"),
  ],
};
