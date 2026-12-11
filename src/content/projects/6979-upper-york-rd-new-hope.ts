import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6979-upper-york-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6979-upper-york-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6979-upper-york-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmtvnugtm0001gm094j2nrap3. */
export const project: Project = {
  slug: "6979-upper-york-rd-new-hope",
  title: "6979 Upper York Rd, New Hope",
  description:
    "A stone and stucco house on Upper York Road, photographed outside only — elevations, the entrance and the landscaping.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-09-11",
      source: { system: "crm", projectId: "cmtvnugtm0001gm094j2nrap3" },
    },
  ],

  address: "6979 Upper York Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An exteriors-only brief. No interiors were shot, so this is eight frames of the building and its setting rather than a walk-through.",
    "Stone, stucco and slate, with boulder landscaping and mature planting that has clearly been maintained for a long time.",
    "Shot in September with the light coming across rather than down.",
  ],

  images: [
    image("main", "01-entrance-portico.jpg", "The stone entrance portico"),
    image("main", "02-front-from-lawn.jpg", "The front elevation from the lawn"),
    image("main", "03-rear-elevation.jpg", "The rear elevation with its tall windows"),
    image("main", "04-front-boulders.jpg", "The front with boulder landscaping below it"),
    image("main", "05-stone-path.jpg", "The stone path running through the planting"),
    image("main", "06-garage-wing.jpg", "The garage wing and drive"),
    image("main", "07-drive.jpg", "The drive approaching the house"),
    image("main", "08-from-garden.jpg", "The house seen from the garden"),
  ],
};
