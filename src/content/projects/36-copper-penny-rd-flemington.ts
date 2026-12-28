import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/36-copper-penny-rd-flemington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/36-copper-penny-rd-flemington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/36-copper-penny-rd-flemington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "36-copper-penny-rd-flemington",
  title: "36 Copper Penny Rd, Flemington",
  description:
    "Real estate photography of 36 Copper Penny Rd, a home with timber beams, an open staircase and a wooded deck in Flemington, NJ, listed by Devon LeCompte and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-01",
      source: { system: "hdphotohub", siteId: 628502 },
    },
  ],

  address: "36 Copper Penny Rd, Flemington, NJ",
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
    "OM Media photographed 36 Copper Penny Rd in July 2022.",
    "The photos show a dining room under exposed beams, a living room with a stone fireplace, a sweeping wood staircase, vaulted bedrooms and a deck backing onto the woods.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Dining room with exposed beams and a chandelier"),
    image("main", "02-photo-02.jpg", "Living room with a stone fireplace and arched window"),
    image("main", "03-photo-03.jpg", "Wood staircase rising through the foyer"),
    image("main", "04-photo-04.jpg", "Staircase seen from the upper landing"),
    image("main", "05-photo-05.jpg", "Vaulted bedroom with a ceiling fan"),
    image("main", "06-photo-06.jpg", "Bedroom with a mint green accent wall"),
    image("main", "07-photo-07.jpg", "Deck with seating overlooking the woods"),
    image("main", "08-photo-08.jpg", "Rear of the home with a deck and umbrella"),
  ],
};
