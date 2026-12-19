import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/30-rosemilt-pl-morristown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/30-rosemilt-pl-morristown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/30-rosemilt-pl-morristown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "30-rosemilt-pl-morristown",
  title: "30 Rosemilt Pl, Morristown",
  description:
    "30 Rosemilt Pl in Morristown — listing photography for Kathleen Boyd, October 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-21",
      source: { system: "hdphotohub", siteId: 403033 },
    },
  ],

  address: "30 Rosemilt Pl, Morristown, NJ",
  locality: "Morristown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kathleen Boyd",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Kathleen Boyd's listing in October 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "30 Rosemilt Pl, Morristown — photo 1"),
    image("main", "02-photo-02.jpg", "30 Rosemilt Pl, Morristown — photo 2"),
    image("main", "03-photo-03.jpg", "30 Rosemilt Pl, Morristown — photo 3"),
    image("main", "04-photo-04.jpg", "30 Rosemilt Pl, Morristown — photo 4"),
    image("main", "05-photo-05.jpg", "30 Rosemilt Pl, Morristown — photo 5"),
    image("main", "06-photo-06.jpg", "30 Rosemilt Pl, Morristown — photo 6"),
    image("main", "07-photo-07.jpg", "30 Rosemilt Pl, Morristown — photo 7"),
    image("main", "08-photo-08.jpg", "30 Rosemilt Pl, Morristown — photo 8"),
  ],
};
