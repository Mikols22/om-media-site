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
    "Real estate photography of 53 Peoples Line Rd, a white colonial with a pool and pergola in Somerset, NJ, listed by Janet Stefandl of Compass and photographed by OM Media.",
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
    "OM Media photographed 53 Peoples Line Rd in August 2024.",
    "The photos show a white colonial on a broad lawn, a two-story family room with a dark accent wall, a finished lower level, bright bedrooms and a backyard with a pergola and in-ground pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial home with a manicured front lawn"),
    image("main", "02-photo-02.jpg", "Bathroom with a white vanity and black faucet"),
    image("main", "03-photo-03.jpg", "Two-story family room with a dark accent wall and wood floors"),
    image("main", "04-photo-04.jpg", "Finished lower level with carpet and a staircase"),
    image("main", "05-photo-05.jpg", "Open basement recreation space with carpet"),
    image("main", "06-photo-06.jpg", "Bedroom with light blue walls and a window"),
    image("main", "07-photo-07.jpg", "Pergola and paver patio beside an in-ground pool"),
    image("main", "08-photo-08.jpg", "Side of the home with an attached garage and driveway"),
  ],
};
