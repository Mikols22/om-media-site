import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/269-glenmoor-rd-gladwyne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/269-glenmoor-rd-gladwyne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/269-glenmoor-rd-gladwyne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmubmvtjs0001kz04ol8n2xdg. */
export const project: Project = {
  slug: "269-glenmoor-rd-gladwyne",
  title: "269 Glenmoor Rd, Gladwyne",
  description:
    "A seven-thousand-square-foot Gladwyne house built around an indoor atrium with a mature tree growing under the roof.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-09-25",
      source: { system: "crm", projectId: "cmubmvtjs0001kz04ol8n2xdg" },
    },
  ],

  address: "269 Glenmoor Rd, Gladwyne, PA",
  locality: "Gladwyne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The atrium is the house. A full-height court open to the balcony above, planted with a tree tall enough to reach the second floor — built in, not placed, and lit from the roof.",
    "Five frames rather than fifteen. The rooms around the atrium are formal and of their period: grasscloth in the dining room, a gold-lacquered sitting room with a Japanese screen, a living room in blue velvet.",
    "A short selection, chosen for the rooms that are particular to this house rather than a full walkthrough.",
  ],

  images: [
    image("main", "01-atrium.jpg", "Indoor atrium planted with a mature tree, balcony running above and rooms opening off it"),
    image("main", "02-dining-grasscloth.jpg", "Dining room with grasscloth walls, a long table and sconces either side of the art"),
    image("main", "03-living-blue-velvet.jpg", "Living room with blue velvet seating around a glass table beneath a vaulted ceiling"),
    image("main", "04-sitting-screen.jpg", "Sitting room with gold-lacquered panelling and a Japanese screen on the long wall"),
    image("main", "05-family-stone-fireplace.jpg", "Family room with a stone fireplace under an arched window and a vaulted ceiling"),
  ],
};
