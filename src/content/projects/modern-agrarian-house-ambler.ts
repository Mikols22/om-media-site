import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/modern-agrarian-house-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/modern-agrarian-house-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/modern-agrarian-house-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmqzna7jl0001gi0ah6rlkjlt. */
export const project: Project = {
  slug: "modern-agrarian-house-ambler",
  title: "A Modern Agrarian House — Ambler",
  description:
    "A contemporary farm group in Ambler, photographed for Asher + Slaunwhite — white gables, board-formed concrete, cedar soffits and a cantilevered bay.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-07-23",
      source: { system: "crm", projectId: "cmqzna7jl0001gi0ah6rlkjlt" },
    },
  ],

  locality: "Ambler, PA",

  industries: ["architecture"],
  services: ["Architectural photography", "Aerial photography", "Detail photography"],

  credits: [
    {
      name: "Susan Asher",
      role: "Architect",
      company: "Asher + Slaunwhite Architects",
    },
  ],

  intro: [
    "An architect's set, not an estate agent's: almost all of it is outside, because what this building is about is how its volumes sit against each other and against the land.",
    "The vocabulary is agricultural pulled straight — plain gables, no eaves to speak of, board-formed concrete walls holding the garden, cedar soffits where you look up into them. Those get frames of their own.",
    "The cantilevered bay is the one gesture the house allows itself, so it is shot three ways: close, from below, and as part of the elevation.",
    "One aerial is in here doing a specific job. From the ground the group reads as separate buildings; from above you can see it is one plan.",
  ],

  images: [
    image("main", "01-house-across-lawn.jpg", "The house across the lawn"),
    image("main", "02-cantilevered-bay.jpg", "The cantilevered bay, close"),
    image("main", "03-bay-from-below.jpg", "The bay seen from below"),
    image("main", "04-cedar-soffit.jpg", "The cedar soffit underside"),
    image("main", "05-concrete-wall.jpg", "A board-formed concrete garden wall"),
    image("main", "06-entry-timber-door.jpg", "The entry and its timber door"),
    image("main", "07-drive-poplars.jpg", "The drive between the poplars"),
    image("main", "08-aerial-plan.jpg", "Aerial, showing the plan"),
    image("main", "09-courtyard.jpg", "The courtyard between the volumes"),
    image("main", "10-paddock-fence.jpg", "The paddock fence"),
    image("main", "11-through-glass.jpg", "The interior seen through the glass"),
    image("main", "12-long-elevation.jpg", "The long low elevation"),
  ],
};
