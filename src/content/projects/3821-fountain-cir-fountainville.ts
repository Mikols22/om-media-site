import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3821-fountain-cir-fountainville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3821-fountain-cir-fountainville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3821-fountain-cir-fountainville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmrseem430001ju049afhwax3. */
export const project: Project = {
  slug: "3821-fountain-cir-fountainville",
  title: "3821 Fountain Cir, Fountainville",
  description:
    "A colonial in Fountainville built around a resort-style pool — free-form water, a spa, a pergola and a stone outdoor fireplace.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-07-25",
      source: { system: "crm", projectId: "cmrseem430001ju049afhwax3" },
    },
  ],

  address: "3821 Fountain Cir, Fountainville, PA",
  locality: "Fountainville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography", "Floor plans"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The pool is the listing. Free-form, with a raised spa spilling into it, a pergola along one side, an outdoor kitchen and a stone fireplace with seating around it.",
    "The overhead aerial is the frame that explains the whole arrangement; from the ground it reads as a series of separate things.",
    "Lake Nockamixon is close enough to be in the drone frames. Measured plans at the bottom.",
  ],

  images: [
    image("main", "01-aerial-pool.jpg", "Overhead aerial of the free-form pool and spa"),
    image("main", "02-house-from-lawn.jpg", "The colonial seen from the lawn"),
    image("main", "03-aerial-property.jpg", "Aerial over the property and the countryside beyond"),
    image("main", "04-lake.jpg", "The lake from the air"),
    image("main", "05-pool-pergola.jpg", "The pool and spa with the pergola alongside"),
    image("main", "06-outdoor-kitchen.jpg", "The built-in outdoor kitchen"),
    image("main", "07-outdoor-fireplace.jpg", "The stone outdoor fireplace with seating around it"),
    image("main", "08-white-kitchen.jpg", "White kitchen with a central island"),
    image("main", "09-family-stone-fireplace.jpg", "Family room with a stone fireplace"),
    image("main", "10-aerial-lavender.jpg", "Aerial over the lavender rows and a red barn nearby"),
  ],

  floorPlans: [
    image("main", "11-floor-plan-1.jpg", "OM Media measured floor plan — ground floor"),
    image("main", "12-floor-plan-2.jpg", "OM Media measured floor plan — first floor"),
    image("main", "13-floor-plan-3.jpg", "OM Media measured floor plan — second floor"),
  ],
};
