import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/none-such-farms-buckingham";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/none-such-farms-buckingham/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/none-such-farms-buckingham.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmwmbptn60003l508cs0ez0bk. */
export const project: Project = {
  slug: "none-such-farms-buckingham",
  title: "None Such Farms",
  description:
    "The farmhouse at None Such Farms in Buckingham — guest rooms, the kitchen, and the porches that look out over the fields.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-12-01",
      source: { system: "crm", projectId: "cmwmbptn60003l508cs0ez0bk" },
    },
  ],

  locality: "Buckingham, PA",

  industries: ["hospitality"],
  services: ["Hospitality photography", "Interior photography"],

  credits: [
    {
      name: "Rhonda Yerkes",
      role: "Client",
      company: "None Such Farms",
    },
  ],

  videos: [
    {
      title: "The Farm House at None Such — a Bucks County farm stay",
      youTubeId: "xEdM1CQkTo0",
      orientation: "landscape",
    },
  ],

  intro: [
    "A farmhouse is photographed the way a guest arrives at it: the door, then the rooms they will sleep in, then the view they will have breakfast in front of.",
    "The porches do the most work. Anyone deciding where to stay is really deciding where they will sit at six in the evening, so those frames are shot late with the table already laid.",
    "Guest rooms are kept quiet and square-on. A room photographed at an angle looks staged; photographed straight, it looks like somewhere you could put your bag down.",
    "The kitchen is in here for a different reason — a professional range in a farmhouse tells you the place cooks properly, and that sells a stay as much as the bedrooms do.",
  ],

  images: [
    image("main", "01-porch-dinner.jpg", "The porch set for dinner above the fields"),
    image("main", "02-porch-view.jpg", "The view from the porch across the farm"),
    image("main", "03-front-door.jpg", "The front door under its wreath"),
    image("main", "04-kitchen-range.jpg", "The kitchen and its professional range"),
    image("main", "05-range-hood.jpg", "The range and hood, close"),
    image("main", "06-dining-chandelier.jpg", "The dining room under its chandelier"),
    image("main", "07-sitting-room.jpg", "The sitting room"),
    image("main", "08-blue-room-toile.jpg", "A guest room in blue toile"),
    image("main", "09-green-twin-room.jpg", "The green twin room"),
    image("main", "10-room-with-fields.jpg", "A guest room with the fields beyond"),
    image("main", "11-blue-bath.jpg", "The blue guest bath"),
    image("main", "12-window-seat.jpg", "The window seat"),
  ],
};
