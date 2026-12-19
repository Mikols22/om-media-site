import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/402-washington-crossing-pennington-rd-titusville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/402-washington-crossing-pennington-rd-titusville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/402-washington-crossing-pennington-rd-titusville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "402-washington-crossing-pennington-rd-titusville",
  title: "402 Washington Crossing Pennington Rd, Titusville",
  description:
    "402 Washington Crossing Pennington Rd in Titusville — listing photography for Gina Spaziano, July 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-20",
      source: { system: "hdphotohub", siteId: 324924 },
    },
  ],

  address: "402 Washington Crossing Pennington Rd, Titusville, NJ",
  locality: "Titusville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Gina Spaziano's listing in July 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "402 Washington Crossing Pennington Rd, Titusville — photo 1"),
    image("main", "02-photo-02.jpg", "402 Washington Crossing Pennington Rd, Titusville — photo 2"),
    image("main", "03-photo-03.jpg", "402 Washington Crossing Pennington Rd, Titusville — photo 3"),
    image("main", "04-photo-04.jpg", "402 Washington Crossing Pennington Rd, Titusville — photo 4"),
    image("main", "05-photo-05.jpg", "402 Washington Crossing Pennington Rd, Titusville — photo 5"),
    image("main", "06-photo-06.jpg", "402 Washington Crossing Pennington Rd, Titusville — photo 6"),
    image("main", "07-photo-07.jpg", "402 Washington Crossing Pennington Rd, Titusville — photo 7"),
    image("main", "08-photo-08.jpg", "402 Washington Crossing Pennington Rd, Titusville — photo 8"),
  ],
};
