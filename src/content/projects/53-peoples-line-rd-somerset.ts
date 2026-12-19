import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/53-peoples-line-rd-somerset";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/53-peoples-line-rd-somerset/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/53-peoples-line-rd-somerset.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "53-peoples-line-rd-somerset",
  title: "53 Peoples Line Rd, Somerset",
  description:
    "53 Peoples Line Rd in Somerset — listing photography for Janet Stefandl-Compass, August 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-15",
      source: { system: "hdphotohub", siteId: 1622444 },
    },
  ],

  address: "53 Peoples Line Rd, Somerset, NJ",
  locality: "Somerset, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Janet Stefandl-Compass",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Janet Stefandl-Compass's listing in August 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "53 Peoples Line Rd, Somerset — photo 1"),
    image("main", "02-photo-02.jpg", "53 Peoples Line Rd, Somerset — photo 2"),
    image("main", "03-photo-03.jpg", "53 Peoples Line Rd, Somerset — photo 3"),
    image("main", "04-photo-04.jpg", "53 Peoples Line Rd, Somerset — photo 4"),
    image("main", "05-photo-05.jpg", "53 Peoples Line Rd, Somerset — photo 5"),
    image("main", "06-photo-06.jpg", "53 Peoples Line Rd, Somerset — photo 6"),
    image("main", "07-photo-07.jpg", "53 Peoples Line Rd, Somerset — photo 7"),
    image("main", "08-photo-08.jpg", "53 Peoples Line Rd, Somerset — photo 8"),
  ],
};
