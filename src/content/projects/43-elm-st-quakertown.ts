import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/43-elm-st-quakertown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/43-elm-st-quakertown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/43-elm-st-quakertown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmratt69r0001jd0ap0zk5itj. */
export const project: Project = {
  slug: "43-elm-st-quakertown",
  title: "43 Elm St, Quakertown",
  description:
    "A brick cape in Quakertown taken back and redone — navy kitchen, a slatted bedroom wall and a bar in the basement.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-07-11",
      source: { system: "crm", projectId: "cmratt69r0001jd0ap0zk5itj" },
    },
  ],

  address: "43 Elm St, Quakertown, PA",
  locality: "Quakertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Brandon Hill",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A small house done well. Navy cabinetry, a slatted timber accent wall in the bedroom, and a basement finished as a proper room rather than a store.",
    "Photographed staged and empty of clutter, which is what a renovation at this size needs — nothing to distract from the work.",
  ],

  images: [
    image("main", "01-brick-cape.jpg", "The brick cape from the front"),
    image("main", "02-house-garage.jpg", "The house from the side with its garage"),
    image("main", "03-navy-kitchen.jpg", "Navy kitchen with a central island"),
    image("main", "04-kitchen-far-end.jpg", "The kitchen from the far end"),
    image("main", "05-living-fireplace.jpg", "Living room with the fireplace and built-ins"),
    image("main", "06-slat-wall-bedroom.jpg", "Bedroom with a slatted timber accent wall"),
    image("main", "07-basement-bar.jpg", "Basement bar with a beverage fridge"),
    image("main", "08-basement-lounge.jpg", "The finished basement lounge"),
    image("main", "09-bath.jpg", "Bath with a timber vanity"),
    image("main", "10-rear-garden.jpg", "The back garden with its deck"),
  ],
};
