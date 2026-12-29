import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-stockton-february-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-stockton-february-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-stockton-february-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-stockton-february-2022",
  title: "A Classic Colonial with a Wine Room — Stockton",
  description:
    "Photography of a classic colonial with a stone fireplace, arched windows, gold fixtures and a wine room in Stockton, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-14",
      source: { system: "hdphotohub", siteId: 477911 },
    },
  ],

  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Stockton home in February 2022.",
    "The photos show the colonial in a winter setting, a sitting room with a stone fireplace and leather chairs, arched windows, gold bath fixtures and a wine room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home on a snowy lawn with bare trees"),
    image("main", "02-photo-02.jpg", "Sitting room with a stone fireplace and red leather chairs"),
    image("main", "03-photo-03.jpg", "Hallway with white doors and wood floors"),
    image("main", "04-photo-04.jpg", "Room with an arched window and soft green walls"),
    image("main", "05-photo-05.jpg", "Staircase landing with an arched window"),
    image("main", "06-photo-06.jpg", "Gold faucet on a pink bathroom wall"),
    image("main", "07-photo-07.jpg", "Wine room with wood racks"),
    image("main", "08-photo-08.jpg", "Gold starburst light fixture on a white wall"),
  ],
};
