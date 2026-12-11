import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/13-rope-walk-rd-upper-black-eddy";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/13-rope-walk-rd-upper-black-eddy/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/13-rope-walk-rd-upper-black-eddy.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmorc5dhv000bl504fn2dg8vx. */
export const project: Project = {
  slug: "13-rope-walk-rd-upper-black-eddy",
  title: "13 Rope Walk Rd, Upper Black Eddy",
  description:
    "A modern black barn on open ground in Upper Black Eddy, with a red barn beside it and a pool between the two.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-08",
      source: { system: "crm", projectId: "cmorc5dhv000bl504fn2dg8vx" },
    },
  ],

  address: "13 Rope Walk Rd, Upper Black Eddy, PA",
  locality: "Upper Black Eddy, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography", "Floor plans"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Black cladding, a red standing-seam roof and a pool, set in a field with a nineteenth-century red barn for company. The contrast between the two buildings is the picture.",
    "Inside it is timber-lined and warm: a vaulted living room with a window wall, a bar under an antler chandelier, a long kitchen island with open shelving.",
    "Plans for all three levels at the bottom.",
  ],

  images: [
    image("main", "01-aerial-barn.jpg", "Aerial of the modern barn and the red barn across the field"),
    image("main", "02-black-elevation.jpg", "The black elevation from the drive"),
    image("main", "03-aerial-fields.jpg", "Aerial over the open fields around the property"),
    image("main", "04-living-vaulted.jpg", "Living room with a vaulted timber ceiling and a window wall"),
    image("main", "05-living-beams.jpg", "Living room with dark beams and the view out"),
    image("main", "06-bar-antler.jpg", "The bar with red stools under an antler chandelier"),
    image("main", "07-kitchen-island.jpg", "The long kitchen island with stools and open shelving"),
    image("main", "08-covered-outdoor-room.jpg", "Covered outdoor room with a grill and dining table"),
    image("main", "09-bath-teak.jpg", "Bath with a walk-in shower and a teak bench"),
    image("main", "10-screened-porch.jpg", "Screened porch looking out over the field"),
  ],

  floorPlans: [
    image("main", "11-floor-plan-1.jpg", "OM Media measured floor plan — ground floor"),
    image("main", "12-floor-plan-2.jpg", "OM Media measured floor plan — first floor"),
    image("main", "13-floor-plan-3.jpg", "OM Media measured floor plan — second floor"),
  ],
};
