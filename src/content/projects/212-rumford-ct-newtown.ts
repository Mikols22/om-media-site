import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/212-rumford-ct-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/212-rumford-ct-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/212-rumford-ct-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmqjs472b0005ji048g94j1oj. */
export const project: Project = {
  slug: "212-rumford-ct-newtown",
  title: "212 Rumford Ct, Newtown",
  description:
    "A renovated townhouse in Newtown with arched windows either side of the fireplace and a brick patio behind it.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-06-22",
      source: { system: "crm", projectId: "cmqjs472b0005ji048g94j1oj" },
    },
  ],

  address: "212 Rumford Ct, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
      company: "Kurfiss Sotheby's International Realty",
    },
  ],

  intro: [
    "A townhouse taken back and redone: white cabinetry, a dark island, and a pair of arched windows flanking the fireplace that give the main room its shape.",
    "The brick patio behind is private and planted, which on a townhouse is the thing that sells it.",
    "Twenty-seven frames taken; ten here.",
  ],

  images: [
    image("main", "01-townhouse-street.jpg", "The townhouse from the street"),
    image("main", "02-kitchen-dark-island.jpg", "White kitchen with a dark island"),
    image("main", "03-living-arched.jpg", "Living room with arched windows either side of the fireplace"),
    image("main", "04-fireplace-wall.jpg", "The fireplace wall between its arched windows"),
    image("main", "05-farmhouse-sink.jpg", "The farmhouse sink in the kitchen run"),
    image("main", "06-brick-patio.jpg", "The brick patio with umbrellas"),
    image("main", "07-patio-to-house.jpg", "The patio looking back at the house"),
    image("main", "08-window-seat.jpg", "A built-in window seat with shelving"),
    image("main", "09-landing.jpg", "The landing above the stair"),
    image("main", "10-garden.jpg", "The garden beyond the patio"),
  ],
};
