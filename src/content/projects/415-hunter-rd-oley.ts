import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/415-hunter-rd-oley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/415-hunter-rd-oley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/415-hunter-rd-oley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmpe7x756000dl204iwedmskb. */
export const project: Project = {
  slug: "415-hunter-rd-oley",
  title: "415 Hunter Rd, Oley",
  description:
    "A brick house in the Oley Valley with a pool, and a classic car collection kept in a timber-framed barn.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-06-01",
      source: { system: "crm", projectId: "cmpe7x756000dl204iwedmskb" },
    },
  ],

  address: "415 Hunter Rd, Oley, PA",
  locality: "Oley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography", "Floor plans", "Twilight photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
      company: "Team Whetzel",
    },
  ],

  intro: [
    "Brick and stone on open ground, with a pool at the back and a long drive in. Shot at dusk for the exterior and through the day for everything else.",
    "The barn is the reason this listing is different. Fifteen or so classic cars under a full timber frame, lit from above — the kind of room that is usually photographed badly with a phone and deserved better.",
    "Measured plans at the bottom of the page.",
  ],

  images: [
    image("main", "01-twilight-pool.jpg", "The brick house at dusk with the pool lit in front of it"),
    image("main", "02-aerial.jpg", "Aerial over the house, pool and grounds"),
    image("main", "03-car-collection.jpg", "Classic cars ranged beneath the barn's timber trusses"),
    image("main", "04-cars-from-mezzanine.jpg", "The car collection seen from the mezzanine above"),
    image("main", "05-white-kitchen.jpg", "White kitchen with a black island and pendants"),
    image("main", "06-family-brick-fireplace.jpg", "Family room with a brick fireplace and built-ins"),
    image("main", "07-pool-loungers.jpg", "The pool with loungers along one side"),
    image("main", "08-bedroom-coffered.jpg", "Bedroom with a coffered ceiling and windows on two walls"),
    image("main", "09-workshop.jpg", "The workshop with benches and tools along the wall"),
    image("main", "10-arched-door.jpg", "The arched front door in the brick elevation"),
  ],

  floorPlans: [
    image("main", "11-floor-plan-1.jpg", "OM Media measured floor plan — ground floor"),
    image("main", "12-floor-plan-2.jpg", "OM Media measured floor plan — first floor"),
    image("main", "13-floor-plan-3.jpg", "OM Media measured floor plan — second floor"),
  ],
};
