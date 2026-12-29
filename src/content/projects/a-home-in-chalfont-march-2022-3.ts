import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-chalfont-march-2022-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-chalfont-march-2022-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-chalfont-march-2022-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-chalfont-march-2022-3",
  title: "A Wooded Hillside Home with a Grand Deck — Chalfont",
  description:
    "Photography of a hillside home on a wooded lot with a cherry kitchen, a wood-paneled fireplace room and a large multi-level deck in Chalfont, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-20",
      source: { system: "hdphotohub", siteId: 509358 },
    },
  ],

  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Chalfont home in March 2022.",
    "Highlights include an aerial view of the wooded lot, a foyer with a black front door, a cherry-wood kitchen, a brick fireplace set in rich wood paneling and an expansive deck among the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home on a wooded hillside"),
    image("main", "02-photo-02.jpg", "Foyer with a staircase, black front door and chandelier"),
    image("main", "03-photo-03.jpg", "Kitchen with cherry cabinets and a white island"),
    image("main", "04-photo-04.jpg", "Kitchen counter with cherry cabinetry and stainless refrigerator"),
    image("main", "05-photo-05.jpg", "Family room with a brick fireplace surrounded by wood paneling"),
    image("main", "06-photo-06.jpg", "Home office with mint green walls and a desk"),
    image("main", "07-photo-07.jpg", "Bathroom with green tile and a wood vanity"),
    image("main", "08-photo-08.jpg", "Large deck with a dining table overlooking the woods"),
  ],
};
