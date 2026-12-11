import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/113-watercrest-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/113-watercrest-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/113-watercrest-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmp5rzd700001ky04qkx5aifj. */
export const project: Project = {
  slug: "113-watercrest-dr-doylestown",
  title: "113 Watercrest Dr, Doylestown",
  description:
    "A colonial on a wooded Doylestown lot with its own tennis court and a timber-ceilinged sunroom.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-20",
      source: { system: "crm", projectId: "cmp5rzd700001ky04qkx5aifj" },
    },
  ],

  address: "113 Watercrest Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography", "Floor plans"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
      company: "eXp — Sarah Peters Team",
    },
  ],

  intro: [
    "Set among mature trees with a tennis court cut into the lot — which, like a pool, is something a drone explains in one frame and the ground never does.",
    "The sunroom is the best room: timber ceiling, windows on three sides, and the woodland right outside them.",
    "Measured plans at the bottom.",
  ],

  images: [
    image("main", "01-house-under-trees.jpg", "The house seen from the lawn under mature trees"),
    image("main", "02-aerial.jpg", "Aerial over the property"),
    image("main", "03-aerial-boundary.jpg", "Aerial showing the lot and its boundary"),
    image("main", "04-tennis-court.jpg", "The tennis court cut into the wooded lot"),
    image("main", "05-sunroom.jpg", "Sunroom with a timber ceiling and windows on three sides"),
    image("main", "06-kitchen.jpg", "Oak kitchen with a central island"),
    image("main", "07-family-brick-fireplace.jpg", "Family room with a brick fireplace"),
    image("main", "08-living-bay.jpg", "Living room with bay windows"),
    image("main", "09-primary-bedroom.jpg", "Primary bedroom with windows to the trees"),
    image("main", "10-deck.jpg", "The deck looking out into the woodland"),
  ],

  floorPlans: [
    image("main", "11-floor-plan-1.jpg", "OM Media measured floor plan — ground floor"),
    image("main", "12-floor-plan-2.jpg", "OM Media measured floor plan — first floor"),
    image("main", "13-floor-plan-3.jpg", "OM Media measured floor plan — second floor"),
  ],
};
