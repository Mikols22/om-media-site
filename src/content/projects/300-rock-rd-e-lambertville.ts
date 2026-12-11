import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/300-rock-rd-e-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/300-rock-rd-e-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/300-rock-rd-e-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmr3t2es60001l504kgzntvd2. */
export const project: Project = {
  slug: "300-rock-rd-e-lambertville",
  title: "300 Rock Rd E, Lambertville",
  description:
    "A fully renovated house outside Lambertville — white oak, a teal splashback and a chequerboard floor, staged and shot in a morning.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-08-11",
      source: { system: "crm", projectId: "cmr3t2es60001l504kgzntvd2" },
    },
  ],

  address: "300 Rock Rd E, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography", "Floor plans"],

  credits: [
    {
      name: "Ben Sanford",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Taken back to the studs and finished in white oak, white paint and matte black. Staged properly, which on a renovation is what separates a flip from a house.",
    "The chequerboard floor in the bedroom is the one decision somebody took a risk on, and it works.",
    "Measured plans at the bottom.",
  ],

  images: [
    image("main", "01-house-from-lawn.jpg", "The house seen across the lawn"),
    image("main", "02-house-side.jpg", "The house from the side with its stone and siding"),
    image("main", "03-kitchen-teal.jpg", "Kitchen with a dark island and a teal tile splashback"),
    image("main", "04-living-room.jpg", "Living room with windows on two walls"),
    image("main", "05-bedroom-chequerboard.jpg", "Bedroom with a chequerboard floor"),
    image("main", "06-dining.jpg", "Dining area with a round table and oak chairs"),
    image("main", "07-bath-navy.jpg", "Bath with a navy vanity and black fittings"),
    image("main", "08-marble-shower.jpg", "Marble shower with brass fittings"),
    image("main", "09-entrance-porch.jpg", "The covered entrance porch"),
    image("main", "10-lawn.jpg", "The lawn running down to the treeline"),
  ],

  floorPlans: [
    image("main", "11-floor-plan-1.jpg", "OM Media measured floor plan — main floor"),
    image("main", "12-floor-plan-2.jpg", "OM Media measured floor plan — lower level"),
  ],
};
