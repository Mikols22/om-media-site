import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1230-mt-pleasant-rd-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1230-mt-pleasant-rd-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1230-mt-pleasant-rd-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cms67dpv40001l404x5727gbm. */
export const project: Project = {
  slug: "1230-mt-pleasant-rd-villanova",
  title: "1230 Mt Pleasant Rd, Villanova",
  description:
    "A Tudor-revival house in Villanova with a turret, a pool and cabana, and arched windows through the principal rooms.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-08-12",
      source: { system: "crm", projectId: "cms67dpv40001l404x5727gbm" },
    },
  ],

  address: "1230 Mt Pleasant Rd, Villanova, PA",
  locality: "Villanova, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography", "Floor plans"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Half-timbering, a conical-roofed turret and a sweeping drive. The aerial is here because the roofscape is half the architecture on a house like this and you cannot see it from the ground.",
    "Inside, arched windows repeat room to room, with a beamed great room at the centre.",
    "Measured plans at the bottom.",
  ],

  images: [
    image("main", "01-aerial.jpg", "Aerial over the Tudor house and its pool"),
    image("main", "02-tudor-front.jpg", "The half-timbered front elevation with its turret"),
    image("main", "03-pool-cabana.jpg", "The pool with its cabana and the house behind"),
    image("main", "04-great-room.jpg", "Great room with a beamed ceiling and arched windows"),
    image("main", "05-dining-arched.jpg", "Dining room beneath arched windows"),
    image("main", "06-kitchen.jpg", "Kitchen with a central island and stools"),
    image("main", "07-primary-vaulted.jpg", "Primary bedroom under a vaulted ceiling"),
    image("main", "08-primary-bath.jpg", "Primary bath with a corner tub"),
    image("main", "09-sauna.jpg", "The cedar sauna"),
    image("main", "10-turret-gardens.jpg", "The turret and gardens from the lawn"),
  ],

  floorPlans: [
    image("main", "11-floor-plan-1.jpg", "OM Media measured floor plan — ground floor"),
    image("main", "12-floor-plan-2.jpg", "OM Media measured floor plan — first floor"),
    image("main", "13-floor-plan-3.jpg", "OM Media measured floor plan — second floor"),
  ],
};
