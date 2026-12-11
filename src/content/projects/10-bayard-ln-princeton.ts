import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/10-bayard-ln-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/10-bayard-ln-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/10-bayard-ln-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmqzm9esm000vld045i3jicag. */
export const project: Project = {
  slug: "10-bayard-ln-princeton",
  title: "10 Bayard Ln, Princeton",
  description:
    "An apartment inside an Italianate mansion on Bayard Lane — a black marble fireplace, tall windows and a bracketed porch outside.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-07-01",
      source: { system: "crm", projectId: "cmqzm9esm000vld045i3jicag" },
    },
  ],

  address: "10 Bayard Ln, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Rachel Fitts",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The building is a nineteenth-century Italianate house with a bracketed cornice and a deep porch, divided into apartments without being ruined.",
    "Inside, the proportions survive: tall windows, deep reveals, and a black marble fireplace in the main room.",
    "A short set — twenty-six frames were taken and the building deserves half of them.",
  ],

  images: [
    image("main", "01-mansion-front.jpg", "The Italianate mansion from the front"),
    image("main", "02-mansion-garden.jpg", "The house seen from the garden"),
    image("main", "03-living-marble-fireplace.jpg", "Living room with a black marble fireplace"),
    image("main", "04-fireplace-detail.jpg", "The marble fireplace with logs stacked beside it"),
    image("main", "05-kitchen.jpg", "Kitchen with a breakfast bar and white cabinetry"),
    image("main", "06-living-chandelier.jpg", "The open living space beneath a modern chandelier"),
    image("main", "07-bedroom-green.jpg", "Bedroom with a green accent wall"),
    image("main", "08-ceiling-rose.jpg", "A sputnik fitting hung below the original ceiling rose"),
    image("main", "09-porch.jpg", "The deep porch and its balustrade"),
    image("main", "10-stair.jpg", "The stair with its runner"),
  ],
};
