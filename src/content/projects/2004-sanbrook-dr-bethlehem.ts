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
    "Real estate photography of 2004 Sanbrook Dr, a two-story home with a built-in library, finished lower level and covered patio in Bethlehem, PA, listed by Katie Werner.",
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
    "OM Media photographed 2004 Sanbrook Dr in Bethlehem in May 2021.",
    "A brick and siding facade, a wood-beamed den lined with built-in bookshelves, a bold red-and-blue bedroom and a covered patio stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story home behind a green lawn"),
    image("main", "02-photo-02.jpg", "Living room with a leather sofa and large windows"),
    image("main", "03-photo-03.jpg", "Dining area with a dark table and chandelier"),
    image("main", "04-photo-04.jpg", "Den with built-in wood bookshelves and ceiling beams"),
    image("main", "05-photo-05.jpg", "Bedroom with red and blue walls"),
    image("main", "06-photo-06.jpg", "Finished lower level with a sofa and desk area"),
    image("main", "07-photo-07.jpg", "Rear of the home with a covered patio"),
    image("main", "08-photo-08.jpg", "Covered patio with a dining set"),
  ],
};
