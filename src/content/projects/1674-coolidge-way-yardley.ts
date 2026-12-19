import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1674-coolidge-way-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1674-coolidge-way-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1674-coolidge-way-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1674-coolidge-way-yardley",
  title: "1674 coolidge way, yardley",
  description:
    "A single-level home in a Yardley community — a white kitchen, a great room with a fireplace and a covered patio.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-06-21",
      source: { system: "hdphotohub", siteId: 287739 },
    },
  ],

  address: "1674 coolidge way, yardley, PA",
  locality: "yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mary Mazza",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An easy, single-floor house: an open kitchen and great room with a fireplace, a dining room with a big cherry hutch, a primary suite with a tray ceiling, and a covered patio with seating walls.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its gables"),
    image("main", "02-community.jpg", "The community entrance"),
    image("main", "03-foyer.jpg", "The foyer"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-living-room.jpg", "The living room and fireplace"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-patio.jpg", "The covered patio"),
  ],
};
