import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/stone-manor-renovation-gladwyne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/stone-manor-renovation-gladwyne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/stone-manor-renovation-gladwyne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "stone-manor-renovation-gladwyne",
  title: "A Stone Manor Renovation — Gladwyne",
  description:
    "Photography of a stone manor in Gladwyne, PA, renovated by Joe Rayer, with new joinery, a white kitchen and marble baths, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-09",
      source: { system: "hdphotohub", siteId: 866214 },
    },
  ],

  locality: "Gladwyne, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Joe Rayer",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Gladwyne renovation for Joe Rayer in March 2023.",
    "The photos show the stone manor on its lawn, a moody study with dark built-ins and a fireplace, a bright family room, a white kitchen, a marble bath and the team on site.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone manor with gables on a broad lawn in Gladwyne"),
    image("main", "02-photo-02.jpg", "Study with dark built-in shelving, a fireplace and chandelier"),
    image("main", "03-photo-03.jpg", "Family room with a beamed ceiling and fireplace"),
    image("main", "04-photo-04.jpg", "White kitchen with an island and hardwood floors"),
    image("main", "05-photo-05.jpg", "Bathroom with a wall-mounted faucet and white vanity"),
    image("main", "06-photo-06.jpg", "Marble bathroom with a glass shower and double vanity"),
    image("main", "07-photo-07.jpg", "Builder standing in a doorway of the house"),
    image("main", "08-photo-08.jpg", "Team reviewing plans in front of the stone manor"),
  ],
};
