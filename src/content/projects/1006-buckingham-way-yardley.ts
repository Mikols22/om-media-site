import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1006-buckingham-way-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1006-buckingham-way-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1006-buckingham-way-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmtj3zppb0001jv041jhalj8u. */
export const project: Project = {
  slug: "1006-buckingham-way-yardley",
  title: "1006 Buckingham Way, Yardley",
  description:
    "A mid-century Yardley house photographed empty — a panelled library, a teal sunroom, and the architecture left to carry the frame.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-09-14",
      source: { system: "crm", projectId: "cmtj3zppb0001jv041jhalj8u" },
    },
  ],

  address: "1006 Buckingham Way, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
      company: "Kurfiss Sotheby's International Realty",
    },
  ],

  intro: [
    "Vacant, unstaged, and shot that way on purpose. White clapboard, a black front door with sidelights, and a long lawn in front.",
    "With nothing in the rooms the job is to keep them square and keep the light even — no furniture to anchor a wide angle, so every vertical has to be true or the picture falls over. The floors are the best thing in the house and they get the room to show.",
    "The panelled library with the built-in desk is the frame to look at. It is the one room in the house that was clearly built for somebody in particular.",
  ],

  images: [
    image("main", "01-front-elevation.jpg", "White clapboard house with a dark roof behind mature trees"),
    image("main", "02-front-door.jpg", "Black front door with sidelights standing open onto the step"),
    image("main", "03-living-room-empty.jpg", "Empty living room with a fireplace, yellow walls and timber floors"),
    image("main", "04-sunroom-teal.jpg", "Teal sunroom with a bank of windows on two walls and a glazed door to the garden"),
    image("main", "05-kitchen.jpg", "Cherry kitchen with a breakfast counter and stool, window above the sink"),
    image("main", "06-kitchen-passage.jpg", "Kitchen passage with cabinetry along one wall and the laundry beyond"),
    image("main", "07-breakfast-counter.jpg", "Breakfast counter with a stool against wainscot panelling, sink beyond"),
    image("main", "08-library-panelled.jpg", "Panelled library with a built-in desk and shelving between the windows"),
    image("main", "09-second-living-empty.jpg", "Second empty living room with a fireplace and windows on two walls"),
    image("main", "10-house-from-lawn.jpg", "The house seen across the lawn from the far side of the garden"),
  ],
};
