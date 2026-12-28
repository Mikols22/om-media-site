import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/38-copper-penny-rd-flemington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/38-copper-penny-rd-flemington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/38-copper-penny-rd-flemington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "38-copper-penny-rd-flemington",
  title: "38 Copper Penny Rd, Flemington",
  description:
    "Real estate photography of 38 Copper Penny Rd, a colonial with a pool and patio in Flemington, NJ, listed by Devon LeCompte and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-27",
      source: { system: "hdphotohub", siteId: 591283 },
    },
  ],

  address: "38 Copper Penny Rd, Flemington, NJ",
  locality: "Flemington, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 38 Copper Penny Rd in May 2022.",
    "The photos show a colonial at the end of a long drive, a backyard pool with a patio, a wood staircase, a laundry room, a family room with a loft, a bedroom, a two-story stone fireplace and a workshop.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial at the end of a long drive"),
    image("main", "02-photo-02.jpg", "Backyard pool beside a patio and gazebo"),
    image("main", "03-photo-03.jpg", "Entry with a wood staircase"),
    image("main", "04-photo-04.jpg", "Laundry room with a utility sink"),
    image("main", "05-photo-05.jpg", "Family room with a loft above"),
    image("main", "06-photo-06.jpg", "Bedroom with a desk and wood furniture"),
    image("main", "07-photo-07.jpg", "Two-story room with a stone chimney"),
    image("main", "08-photo-08.jpg", "Workshop with a workbench and hanging tools"),
  ],
};
