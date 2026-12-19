import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/fall-festival-warwick-farm-brewing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/fall-festival-warwick-farm-brewing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/fall-festival-warwick-farm-brewing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "fall-festival-warwick-farm-brewing",
  title: "Fall Festival — Warwick Farm Brewing",
  description:
    "An autumn festival at Warwick Farm Brewing in Jamison — live music on the hill, a full taproom, and a few thousand people in flannel.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-10-07",
      source: { system: "hdphotohub", siteId: 2554276 },
    },
  ],

  locality: "Jamison, PA",

  industries: ["events", "food-and-bev"],
  services: ["Event photography", "Live music photography"],

  credits: [
    {
      name: "Warwick Farm Brewing",
      role: "Client",
    },
  ],

  intro: [
    "A brewery festival is shot for next year's ticket sales, so the set is built around the two things people come for: the band and the crowd. The stage sits on the hill with the farm and the autumn trees behind it, which is the view the brewery is known for, so it is framed in from both the front and the side.",
    "Between sets the job moves into the crowd and the taproom — the tents, the food trucks, the long tables inside — looking for the moments that make the day look worth driving to. The last frame is after dark, when the stage lights take over.",
  ],

  images: [
    image("main", "01-main-stage.jpg", "The band on the main stage, the farm behind"),
    image("main", "02-band.jpg", "The band from the side of the stage"),
    image("main", "03-guitarist.jpg", "The guitarist mid-song"),
    image("main", "04-horn-section.jpg", "Trumpet and sax on stage"),
    image("main", "05-crowd.jpg", "The crowd under red umbrellas on the hill"),
    image("main", "06-lawn.jpg", "The lawn full of chairs in front of the farm buildings"),
    image("main", "07-brewery-tent.jpg", "The Warwick Farm tent and the beer truck"),
    image("main", "08-taproom.jpg", "Guests at the taproom bar"),
    image("main", "09-taproom-crowd.jpg", "The taproom full in the afternoon"),
    image("main", "10-night-stage.jpg", "The stage after dark under purple light"),
  ],
};
