import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/brokerage-awards-dinner-capital-grille";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/brokerage-awards-dinner-capital-grille/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/brokerage-awards-dinner-capital-grille.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "brokerage-awards-dinner-capital-grille",
  title: "An Awards Dinner — Coldwell Banker Hearthside",
  description:
    "An agent awards dinner for Coldwell Banker Hearthside at The Capital Grille — the tables, the speeches and the people.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-04-02",
      source: { system: "hdphotohub", siteId: 2026296 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["events"],
  services: ["Event photography", "Food photography"],

  credits: [
    {
      name: "Coldwell Banker Hearthside",
      role: "Client",
    },
  ],

  intro: [
    "Awards dinners are for the agents in the room, so the set is about them: the tables set with the brokerage's programmes, the award winners with their plaques, and the conversation across the red booths.",
    "The restaurant is dark and warm, which is beautiful and hard to shoot. The frames are exposed for faces and lit to keep the red walls and the art around them.",
  ],

  images: [
    image("main", "01-restaurant.jpg", "The Capital Grille"),
    image("main", "02-place-setting.jpg", "A place setting and the evening's programme"),
    image("main", "03-tables.jpg", "Tables set for dinner"),
    image("main", "04-dessert.jpg", "Dessert"),
    image("main", "05-reception.jpg", "The reception"),
    image("main", "06-award.jpg", "An award winner with her plaque"),
    image("main", "07-dinner.jpg", "Guests at dinner"),
    image("main", "08-room.jpg", "The room during dinner"),
    image("main", "09-speech.jpg", "A speech during dinner"),
  ],
};
