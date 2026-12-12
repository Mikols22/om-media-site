import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/cape-house-west-harwich";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/cape-house-west-harwich/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/cape-house-west-harwich.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmt8j500r0001k204c4avphpo. */
export const project: Project = {
  slug: "cape-house-west-harwich",
  title: "A Cape House on the Water — West Harwich",
  description:
    "A shingled house on a tidal inlet in West Harwich, recorded for Gacek Design before the work began — aerials over the harbour, the elevations, and the rooms as they stood.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-08-18",
      source: { system: "crm", projectId: "cmt8j500r0001k204c4avphpo" },
    },
  ],

  locality: "West Harwich, MA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Aerial photography", "Existing-conditions documentation"],

  credits: [
    {
      name: "Richard Gacek",
      role: "Interior Designer",
      company: "Gacek Design",
    },
  ],

  intro: [
    "A record rather than a reveal. The designer needed the house as found — before anything was taken out — which is a different brief from the one that produces a portfolio set, and a more useful one at the start of a project.",
    "That means shooting rooms honestly: the panelling, the old tile, the sunroom glazing, the way light actually reaches the back of the plan. Nothing is styled, because styling would defeat the purpose.",
    "The exteriors and aerials carry the page. A shingled gambrel on a tidal inlet with the boats in the channel is the reason this house is worth renovating at all, and it photographs the same before and after.",
    "Shot in August at high water, which is the only state of tide that makes the inlet read as water rather than mud.",
  ],

  images: [
    image("main", "01-harbour-aerial.jpg", "The harbour and its boats from the air"),
    image("main", "02-house-above-water.jpg", "The house above the water"),
    image("main", "03-shingled-elevation.jpg", "The shingled elevation and its red shutters"),
    image("main", "04-gambrel-gable.jpg", "The gambrel gable, close"),
    image("main", "05-the-inlet.jpg", "The inlet at high water"),
    image("main", "06-panelled-room.jpg", "The panelled room and its brick fireplace"),
    image("main", "07-sunroom-water-side.jpg", "The sunroom along the water side"),
    image("main", "08-sunroom-windows.jpg", "The sunroom windows"),
    image("main", "09-pine-room.jpg", "The pine room with its red door"),
    image("main", "10-house-from-drive.jpg", "The house from the drive"),
  ],
};
