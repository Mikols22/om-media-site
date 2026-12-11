import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/51-clemens-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/51-clemens-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/51-clemens-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmqtld4440001le04kl5o7464. */
export const project: Project = {
  slug: "51-clemens-rd-doylestown",
  title: "51 Clemens Rd, Doylestown",
  description:
    "A renovated house on Clemens Road with a long white kitchen, a stone fireplace and a golf course beyond the treeline.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-08-12",
      source: { system: "crm", projectId: "cmqtld4440001le04kl5o7464" },
    },
  ],

  address: "51 Clemens Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography", "Floor plans"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
      company: "Class-Harlan Real Estate",
    },
  ],

  intro: [
    "A split-level opened up and finished in white, with a kitchen island long enough to seat the family and a stone fireplace in the living room.",
    "The drone frame over the treeline shows the golf course next door, which is the kind of thing that does not appear in any photograph taken from the ground.",
    "Measured plans at the bottom.",
  ],

  images: [
    image("main", "01-house-from-lawn.jpg", "The house seen from the lawn"),
    image("main", "02-aerial-overhead.jpg", "Overhead aerial of the house and garden"),
    image("main", "03-aerial-golf.jpg", "Aerial over the golf course beyond the treeline"),
    image("main", "04-kitchen-island.jpg", "White kitchen with a long central island"),
    image("main", "05-living-stone-fireplace.jpg", "Living room with a stone fireplace"),
    image("main", "06-kitchen-dining.jpg", "The kitchen from the dining end"),
    image("main", "07-primary-bedroom.jpg", "Primary bedroom with windows on two walls"),
    image("main", "08-bath-navy.jpg", "Bath with a navy vanity"),
    image("main", "09-terrace.jpg", "Terrace seating under the trees"),
    image("main", "10-lawn.jpg", "The lawn running to the treeline"),
  ],

  floorPlans: [
    image("main", "11-floor-plan-1.jpg", "OM Media measured floor plan — ground floor"),
    image("main", "12-floor-plan-2.jpg", "OM Media measured floor plan — first floor"),
    image("main", "13-floor-plan-3.jpg", "OM Media measured floor plan — second floor"),
  ],
};
