import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/845-spring-hill-rd-riegelsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/845-spring-hill-rd-riegelsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/845-spring-hill-rd-riegelsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmp4b0h980001ky046nd7znff. */
export const project: Project = {
  slug: "845-spring-hill-rd-riegelsville",
  title: "845 Spring Hill Rd, Riegelsville",
  description:
    "A black timber barn conversion with a pool, set in rolling farmland — heavy timber frame inside, long views in every direction.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-26",
      source: { system: "crm", projectId: "cmp4b0h980001ky046nd7znff" },
    },
  ],

  address: "845 Spring Hill Rd, Riegelsville, PA",
  locality: "Riegelsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography", "Floor plans"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Co-Listing Agent",
    },
    {
      name: "Carl Gambino",
      role: "Co-Listing Agent",
    },
  ],

  intro: [
    "Black board-and-batten with a red standing-seam roof, a lap pool along one side, and nothing but farmland for miles. The aerials are here to show that: field patterns running to the ridge in every frame.",
    "Inside, the original barn frame is left doing its job — trusses overhead, posts through the middle of rooms, white plaster and glass filling the gaps.",
    "Measured plans at the bottom.",
  ],

  images: [
    image("main", "01-barn-and-pool.jpg", "The black barn and its pool set in open farmland"),
    image("main", "02-aerial-pool.jpg", "Aerial over the barn, pool and fields"),
    image("main", "03-barn-elevation.jpg", "The barn elevation seen across the field"),
    image("main", "04-aerial-farmland.jpg", "Aerial over the surrounding farmland to the ridge"),
    image("main", "05-kitchen-trusses.jpg", "Kitchen set beneath the barn trusses"),
    image("main", "06-bar-window-wall.jpg", "A bar with stools against a full-height window wall"),
    image("main", "07-living-stone-fireplace.jpg", "Living room with a stone fireplace under the timber frame"),
    image("main", "08-loft-seating.jpg", "Loft seating tucked under the beams"),
    image("main", "09-pool-terrace.jpg", "The lap pool with its lounge terrace"),
    image("main", "10-primary-bedroom.jpg", "Primary bedroom under the exposed timber frame"),
  ],

  floorPlans: [
    image("main", "11-floor-plan-1.jpg", "OM Media measured floor plan — ground floor"),
    image("main", "12-floor-plan-2.jpg", "OM Media measured floor plan — first floor"),
    image("main", "13-floor-plan-3.jpg", "OM Media measured floor plan — barn level"),
  ],
};
