import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/16-dunhill-rd-jackson";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/16-dunhill-rd-jackson/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/16-dunhill-rd-jackson.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmqzmbfjs0001l404kqodbzgo. */
export const project: Project = {
  slug: "16-dunhill-rd-jackson",
  title: "16 Dunhill Rd, Jackson Township",
  description:
    "A timber-frame house in the woods — knotty pine to the ridge, a wraparound porch and a gazebo in the clearing.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-07-10",
      source: { system: "crm", projectId: "cmqzmbfjs0001l404kqodbzgo" },
    },
  ],

  address: "16 Dunhill Rd, Jackson Township, NJ",
  locality: "Jackson Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ben Sanford",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Heavy timber and knotty pine throughout, set in its own clearing with woodland on every side.",
    "Rooms lined entirely in timber are hard to photograph: everything goes orange, and the eye loses the structure. These are white-balanced to keep the pine honest and lit to keep the trusses legible.",
    "A wraparound porch, a gazebo and a stone path through the garden complete it.",
  ],

  images: [
    image("main", "01-house-in-clearing.jpg", "The timber house in its woodland clearing"),
    image("main", "02-house-from-drive.jpg", "The house from the drive through the trees"),
    image("main", "03-great-room-trusses.jpg", "Great room with exposed timber trusses"),
    image("main", "04-kitchen.jpg", "Kitchen with timber cabinetry and stone counters"),
    image("main", "05-dining-trusses.jpg", "Dining room beneath the timber trusses"),
    image("main", "06-loft-bedroom.jpg", "A loft bedroom under the timber frame"),
    image("main", "07-wraparound-porch.jpg", "The wraparound porch with rocking chairs"),
    image("main", "08-gazebo.jpg", "The gazebo with seating in the garden"),
    image("main", "09-stone-path.jpg", "A stone path running through the planting"),
    image("main", "10-roof-structure.jpg", "The open timber roof structure from below"),
  ],
};
