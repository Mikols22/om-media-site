import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/brokerage-event-coldwell-banker-hearthside";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/brokerage-event-coldwell-banker-hearthside/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/brokerage-event-coldwell-banker-hearthside.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "brokerage-event-coldwell-banker-hearthside",
  title: "An Agent Event — Coldwell Banker Hearthside",
  description:
    "An agent appreciation event for Coldwell Banker Hearthside in Bethlehem — a full room, a catered spread, and a pop-up headshot studio.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-06-10",
      source: { system: "hdphotohub", siteId: 2277992 },
    },
  ],

  locality: "Bethlehem, PA",

  industries: ["events"],
  services: ["Event photography", "Headshots", "Food photography"],

  credits: [
    {
      name: "Coldwell Banker Hearthside",
      role: "Client",
    },
  ],

  intro: [
    "A brokerage event is shot for two audiences: the agents who were there and want to share it, and the agents who weren't and might join next time. So the set covers the room filling up under the arched windows, the food, the branded gifts on the tables, and the people.",
    "The headshot station was part of the day — a backdrop and lights set up in a corner so every agent left with a new portrait — and it is shown working, because it is the kind of thing that gets agents to come.",
  ],

  images: [
    image("main", "01-room.jpg", "The room filling up under the arched windows"),
    image("main", "02-full-room.jpg", "The full room in the afternoon"),
    image("main", "03-charcuterie.jpg", "The charcuterie spread"),
    image("main", "04-bites.jpg", "Passed bites on a board"),
    image("main", "05-programme.jpg", "The brokerage's printed programme"),
    image("main", "06-headshot-studio.jpg", "The pop-up headshot studio"),
    image("main", "07-headshot.jpg", "A headshot session in progress"),
    image("main", "08-gifts.jpg", "Branded tumblers for guests"),
    image("main", "09-crowd.jpg", "Agents talking at the tables"),
    image("main", "10-guests.jpg", "Guests at the event"),
  ],
};
