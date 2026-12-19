import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6892-paxson-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6892-paxson-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6892-paxson-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6892-paxson-rd-new-hope",
  title: "6892 Paxson Rd, New Hope",
  description:
    "A new timber-frame barn house in New Hope — a great room under trusses with a wall of glass, a studio, and woods all around.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-10-27",
      source: { system: "hdphotohub", siteId: 1126064 },
    },
  ],

  address: "6892 Paxson Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Paul Tackowiak",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A modern barn in red board and batten set into an autumn hillside. Inside, a great room under heavy timber trusses with a wall of glass onto the woods, a bright kitchen, a library wall and an artist's studio. The aerials show it alone in the trees.",
  ],

  images: [
    image("main", "01-house.jpg", "The barn house among the autumn trees"),
    image("main", "02-barn.jpg", "The long red barn"),
    image("main", "03-aerial.jpg", "The house in the woods from directly above"),
    image("main", "04-great-room.jpg", "The great room under timber trusses"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-library.jpg", "The built-in library"),
    image("main", "07-bath.jpg", "The bath"),
    image("main", "08-chandelier.jpg", "The chandelier under the trusses"),
    image("main", "09-studio.jpg", "The studio"),
    image("main", "10-rear.jpg", "The barn from the lawn"),
  ],
};
