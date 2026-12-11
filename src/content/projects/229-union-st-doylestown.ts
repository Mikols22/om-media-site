import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/229-union-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/229-union-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/229-union-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmp2p8atg0003ju04xwbmf2uu. */
export const project: Project = {
  slug: "229-union-st-doylestown",
  title: "229 Union St, Doylestown",
  description:
    "A craftsman bungalow in Doylestown borough — exposed beams, a deep porch and a dressing room fitted wall to wall.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-14",
      source: { system: "crm", projectId: "cmp2p8atg0003ju04xwbmf2uu" },
    },
  ],

  address: "229 Union St, Doylestown, PA",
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
    "A bungalow behind a white picket fence, a few streets off the centre of Doylestown. The aerial over the borough is here to show how close that is.",
    "Inside, the craftsman bones are intact: exposed beams, a brick fireplace, timber cabinetry, and a primary bedroom under the roof.",
    "Measured plans at the bottom of the page.",
  ],

  images: [
    image("main", "01-craftsman-front.jpg", "The craftsman bungalow behind its white picket fence"),
    image("main", "02-aerial-house.jpg", "Aerial over the house and garden"),
    image("main", "03-aerial-borough.jpg", "Aerial over Doylestown borough"),
    image("main", "04-covered-porch.jpg", "The deep covered porch with seating"),
    image("main", "05-living-beams.jpg", "Living room with exposed beams and a fireplace"),
    image("main", "06-kitchen.jpg", "Kitchen with timber cabinetry and an island"),
    image("main", "07-primary-beams.jpg", "Primary bedroom beneath exposed beams"),
    image("main", "08-dressing-room.jpg", "Dressing room fitted wall to wall"),
    image("main", "09-bath-dark-vanity.jpg", "Bath with a dark double vanity"),
    image("main", "10-rear-garden.jpg", "The rear garden and terrace"),
  ],

  floorPlans: [
    image("main", "11-floor-plan-1.jpg", "OM Media measured floor plan — ground floor"),
    image("main", "12-floor-plan-2.jpg", "OM Media measured floor plan — first floor"),
    image("main", "13-floor-plan-3.jpg", "OM Media measured floor plan — second floor"),
  ],
};
