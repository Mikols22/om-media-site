import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/residence-inn-new-roc-city";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/residence-inn-new-roc-city/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/residence-inn-new-roc-city.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "residence-inn-new-roc-city",
  title: "Residence Inn by Marriott — New Roc City",
  description:
    "Twilight and aerial photography of the Residence Inn by Marriott at New Roc City in New Rochelle, New York.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-21",
      source: { system: "manual" },
    },
  ],

  locality: "New Rochelle, NY",

  industries: ["hospitality", "architecture"],
  services: ["Hotel photography", "Twilight photography", "Drone photography"],

  credits: [
    {
      name: "Residence Inn by Marriott",
      role: "Hotel",
    },
  ],

  intro: [
    "OM Media photographed the Residence Inn at New Roc City at dusk in May 2024, timing the shoot to the moment the sky and the lit windows balance.",
    "An elevated view shows the hotel's round tower and brick facade above the plaza, and a street-level frame captures the glowing entrance and the cinema lights beyond.",
  ],

  images: [
    image("main", "01-aerial-twilight.jpg", "Residence Inn by Marriott at New Roc City at twilight, its round tower lit against a pink sunset sky"),
    image("main", "02-entrance-twilight.jpg", "Lit entrance of the Residence Inn at New Roc City at dusk, with the plaza and cinema marquee beyond"),
  ],
};
