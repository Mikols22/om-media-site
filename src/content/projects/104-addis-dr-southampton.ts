import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/104-addis-dr-southampton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/104-addis-dr-southampton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/104-addis-dr-southampton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmu5s2krb0001jm04p8sas5a6. */
export const project: Project = {
  slug: "104-addis-dr-southampton",
  title: "104 Addis Dr, Southampton",
  description:
    "A brick-and-stone colonial in Southampton — a curved two-storey stair, a window wall in the family room and a paver patio built for a crowd.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-09-18",
      source: { system: "crm", projectId: "cmu5s2krb0001jm04p8sas5a6" },
    },
  ],

  address: "104 Addis Dr, Southampton, PA",
  locality: "Southampton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
      company: "Keller Williams",
    },
  ],

  intro: [
    "Brick and stone, a turret bay and a curved stair behind the front door. The overhead drone frame is here because on a lot this shape it is the only way to show how the house sits — the whole footprint, the drive and the garden read in one picture.",
    "The family room is the room the house is built around: two storeys high, a stone fireplace on one wall and a stack of windows on the other. We shot it twice, once level and once from the stair, because neither frame tells the whole story alone.",
    "Four and a half thousand square feet, photographed room by room rather than as highlights.",
  ],

  images: [
    image("main", "01-front-elevation.jpg", "Brick and stone front elevation with a turret bay and planting along the path"),
    image("main", "02-aerial-overhead.jpg", "Straight-down aerial of the house and garden showing the full footprint"),
    image("main", "03-curved-stair.jpg", "Curved stair rising from the entrance hall with a runner on the treads"),
    image("main", "04-dining-room.jpg", "Formal dining room with panelled walls, a traditional table and a chandelier"),
    image("main", "05-living-room.jpg", "Living room under a vaulted ceiling with windows to the garden"),
    image("main", "06-kitchen-island.jpg", "White kitchen with a granite island, dark base cabinets and stools"),
    image("main", "07-kitchen-cooktop.jpg", "The kitchen from the far side, cooktop island and the breakfast room beyond"),
    image("main", "08-breakfast-shutters.jpg", "Breakfast room with timber cabinetry, plantation shutters and a bay"),
    image("main", "09-family-two-storey.jpg", "Two-storey family room with a stone fireplace and a wall of windows"),
    image("main", "10-family-from-stair.jpg", "The family room seen from the stair, balcony rail across the upper level"),
    image("main", "11-primary-bedroom.jpg", "Primary bedroom with a tray ceiling and a sitting area beyond the bed"),
    image("main", "12-primary-bath.jpg", "Bath with a corner tub set below arched windows and a long vanity"),
    image("main", "13-bedroom-striped.jpg", "Child's bedroom with striped blue walls, a window seat and a rocking chair"),
    image("main", "14-front-wide.jpg", "The front of the house from the lawn with mature planting either side"),
    image("main", "15-patio-fire-pit.jpg", "Paver patio with a fire pit and seating, the garden running away behind"),
    image("main", "16-side-elevation.jpg", "The side elevation from the lawn, brick and stone under a clear sky"),
  ],
};
