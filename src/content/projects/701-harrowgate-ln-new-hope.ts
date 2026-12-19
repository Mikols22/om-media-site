import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/701-harrowgate-ln-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/701-harrowgate-ln-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/701-harrowgate-ln-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "701-harrowgate-ln-new-hope",
  title: "701 Harrowgate Ln, New Hope",
  description:
    "A townhouse in New Hope with a white kitchen, a family room with a corner fireplace and a private paver patio.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-06-29",
      source: { system: "hdphotohub", siteId: 290609 },
    },
  ],

  address: "701 Harrowgate Ln, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A bright end-unit townhouse: warm wood floors, a white kitchen with dark counters opening to a family room and fireplace, bedrooms with window seats, and a fenced patio garden.",
  ],

  images: [
    image("main", "01-front.jpg", "The townhouse and its lawn"),
    image("main", "02-door.jpg", "The front door"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-family-room.jpg", "The family room and fireplace"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-patio.jpg", "The patio"),
  ],
};
