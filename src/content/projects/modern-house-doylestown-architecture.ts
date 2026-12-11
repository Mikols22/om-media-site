import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/modern-house-doylestown-architecture";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/modern-house-doylestown-architecture/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/modern-house-doylestown-architecture.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbup0502sz3mnp3kql7z6u. */
export const project: Project = {
  slug: "modern-house-doylestown-architecture",
  title: "A Modern House — Doylestown",
  description:
    "A contemporary house in Doylestown photographed for the architecture — twilight under a full moon, an infinity pool, and the joinery shot close.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2024-10-09",
      source: { system: "crm", projectId: "cmnnbup0502sz3mnp3kql7z6u" },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["architecture"],
  services: ["Architectural photography", "Twilight photography", "Detail photography"],


  intro: [
    "White volumes, black steel and white oak, set into a clearing with an infinity pool along one side. Architectural work is a different brief from a listing: the subject is the building, not the rooms, so the camera stays square to the facade and the verticals stay true.",
    "The twilight frame with the moon above the roofline took the evening to get — that alignment happens once and then it is gone. The detail frames are the other half of the argument: where oak meets steel, how a reveal is finished, what a fitting looks like against a bare wall.",
  ],

  images: [
    image("main", "01-twilight-moon.jpg", "The house at twilight under a rising moon, the pool lit along its length"),
    image("main", "02-twilight-front.jpg", "The front elevation at dusk, warm interior light behind the glazing"),
    image("main", "03-infinity-pool.jpg", "The infinity pool running out towards the lawn and treeline"),
    image("main", "04-house-from-field.jpg", "The house seen from the field in daylight, oak and black steel"),
    image("main", "05-kitchen-marble.jpg", "Kitchen with a marble island and white oak cabinetry"),
    image("main", "06-living-window-wall.jpg", "Living room with a window wall and a linear fireplace"),
    image("main", "07-floating-stair.jpg", "Floating stair with black steel balustrade against white"),
    image("main", "08-sculptural-tub.jpg", "A sculptural freestanding tub against a timber-clad wall"),
    image("main", "09-joinery-detail.jpg", "Detail of white oak meeting black slatted timber"),
    image("main", "10-light-fitting.jpg", "A sculptural light fitting against the glazing"),
  ],
};
