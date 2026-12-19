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
    "38 Copper Penny Rd in Flemington — listing photography for Devon LeCompte, May 2022.",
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
    "Photographed for Devon LeCompte's listing in May 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "38 Copper Penny Rd, Flemington — photo 1"),
    image("main", "02-photo-02.jpg", "38 Copper Penny Rd, Flemington — photo 2"),
    image("main", "03-photo-03.jpg", "38 Copper Penny Rd, Flemington — photo 3"),
    image("main", "04-photo-04.jpg", "38 Copper Penny Rd, Flemington — photo 4"),
    image("main", "05-photo-05.jpg", "38 Copper Penny Rd, Flemington — photo 5"),
    image("main", "06-photo-06.jpg", "38 Copper Penny Rd, Flemington — photo 6"),
    image("main", "07-photo-07.jpg", "38 Copper Penny Rd, Flemington — photo 7"),
    image("main", "08-photo-08.jpg", "38 Copper Penny Rd, Flemington — photo 8"),
  ],
};
