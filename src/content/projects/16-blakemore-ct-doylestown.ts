import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/16-blakemore-ct-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/16-blakemore-ct-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/16-blakemore-ct-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmodbqdz60001jv04pey8x0wm. */
export const project: Project = {
  slug: "16-blakemore-ct-doylestown",
  title: "16 Blakemore Ct, Doylestown",
  description:
    "A brick carriage home in Doylestown with a vaulted living room, a library wall and a deck into the trees.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-02",
      source: { system: "crm", projectId: "cmodbqdz60001jv04pey8x0wm" },
    },
  ],

  address: "16 Blakemore Ct, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Floor plans"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
      company: "Class-Harlan Real Estate",
    },
  ],

  intro: [
    "Brick and clapboard on a quiet court, well kept and simply presented.",
    "The two rooms worth the drive are the vaulted living room with its arched window and the library with shelving to the ceiling.",
    "Measured plans at the bottom.",
  ],

  images: [
    image("main", "01-front-elevation.jpg", "The brick front elevation from the court"),
    image("main", "02-from-drive.jpg", "The house from the drive with its planting"),
    image("main", "03-living-vaulted.jpg", "Vaulted living room with an arched window above"),
    image("main", "04-white-kitchen.jpg", "White kitchen with a central island"),
    image("main", "05-library.jpg", "Library with built-in shelving and a desk below the window"),
    image("main", "06-dining-room.jpg", "Dining room with a corner cabinet"),
    image("main", "07-bedroom.jpg", "Bedroom in pale blue with windows on two walls"),
    image("main", "08-bath.jpg", "Bath with a double vanity and a glazed shower"),
    image("main", "09-walk-in-closet.jpg", "Fitted walk-in closet with hanging rails and drawers"),
    image("main", "10-deck.jpg", "The deck looking out into the trees"),
  ],

  floorPlans: [
    image("main", "11-floor-plan-1.jpg", "OM Media measured floor plan — ground floor"),
    image("main", "12-floor-plan-2.jpg", "OM Media measured floor plan — first floor"),
    image("main", "13-floor-plan-3.jpg", "OM Media measured floor plan — second floor"),
  ],
};
