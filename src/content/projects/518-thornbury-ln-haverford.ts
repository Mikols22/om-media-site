import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/518-thornbury-ln-haverford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/518-thornbury-ln-haverford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/518-thornbury-ln-haverford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "518-thornbury-ln-haverford",
  title: "518 Thornbury Ln, Haverford",
  description:
    "A traditional house in Haverford with a panelled library, a garden-room sunroom, and a big family kitchen.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-02-09",
      source: { system: "hdphotohub", siteId: 2788078 },
    },
  ],

  address: "518 Thornbury Ln, Haverford, PA",
  locality: "Haverford, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The house is full of character and colour, and the set lets each room show its own: a sunroom papered in green trellis, a mahogany-panelled library with a curved bookcase wall, a formal living room in pink and floral. The kitchen and the bedrooms upstairs are calmer and are shot to give a buyer a sense of how the family part of the house works.",
  ],

  images: [
    image("main", "01-foyer.jpg", "The foyer and stair"),
    image("main", "02-living-room.jpg", "The living room and fireplace"),
    image("main", "03-sunroom.jpg", "A sunroom in green trellis paper"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-library.jpg", "The panelled library"),
    image("main", "06-kitchen.jpg", "The kitchen and island"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-primary-bath.jpg", "The primary bath"),
    image("main", "09-back-stair.jpg", "The back stair"),
    image("main", "10-attic-bedroom.jpg", "A bedroom under the eaves"),
  ],
};
