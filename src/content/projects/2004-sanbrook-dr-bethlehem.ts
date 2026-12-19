import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2004-sanbrook-dr-bethlehem";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2004-sanbrook-dr-bethlehem/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2004-sanbrook-dr-bethlehem.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2004-sanbrook-dr-bethlehem",
  title: "2004 Sanbrook Dr., Bethlehem",
  description:
    "2004 Sanbrook Dr. in Bethlehem — listing photography for Katie Werner, May 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-04",
      source: { system: "hdphotohub", siteId: 257771 },
    },
  ],

  address: "2004 Sanbrook Dr., Bethlehem, PA",
  locality: "Bethlehem, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katie Werner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Katie Werner's listing in May 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2004 Sanbrook Dr., Bethlehem — photo 1"),
    image("main", "02-photo-02.jpg", "2004 Sanbrook Dr., Bethlehem — photo 2"),
    image("main", "03-photo-03.jpg", "2004 Sanbrook Dr., Bethlehem — photo 3"),
    image("main", "04-photo-04.jpg", "2004 Sanbrook Dr., Bethlehem — photo 4"),
    image("main", "05-photo-05.jpg", "2004 Sanbrook Dr., Bethlehem — photo 5"),
    image("main", "06-photo-06.jpg", "2004 Sanbrook Dr., Bethlehem — photo 6"),
    image("main", "07-photo-07.jpg", "2004 Sanbrook Dr., Bethlehem — photo 7"),
    image("main", "08-photo-08.jpg", "2004 Sanbrook Dr., Bethlehem — photo 8"),
  ],
};
