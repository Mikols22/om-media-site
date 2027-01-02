import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-bethlehem-december-2020";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-bethlehem-december-2020/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-bethlehem-december-2020.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-bethlehem-december-2020",
  title: "A Brick Estate with a Sweeping Staircase — Bethlehem",
  description:
    "Photography of a brick estate with an arched entry, beamed family room and a sweeping spiral staircase in Bethlehem, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2020",
      date: "2020-12-15",
      source: { system: "hdphotohub", siteId: 190253 },
    },
  ],

  locality: "Bethlehem, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Bethlehem home in December 2020.",
    "The photos show a brick exterior with an arched wood door, a family room with a vaulted beamed ceiling and a sweeping curved staircase.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home and neighbourhood with a dusting of snow"),
    image("main", "02-photo-02.jpg", "Brick home with multiple garages"),
    image("main", "03-photo-03.jpg", "Arched wood front door set in brick"),
    image("main", "04-photo-04.jpg", "Bedroom with French doors and a TV stand"),
    image("main", "05-photo-05.jpg", "Lower-level room with round porthole windows"),
    image("main", "06-photo-06.jpg", "Family room with a vaulted beamed ceiling and blue sectional"),
    image("main", "07-photo-07.jpg", "Sweeping spiral staircase beside arched wood doors"),
    image("main", "08-photo-08.jpg", "Upstairs landing with a small table and railing"),
  ],
};
