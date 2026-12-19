import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/539-berkley-pl-harleysville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/539-berkley-pl-harleysville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/539-berkley-pl-harleysville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "539-berkley-pl-harleysville",
  title: "539 Berkley Pl, Harleysville",
  description:
    "A newer end-unit townhouse in Harleysville with an open main floor, a white kitchen with an island, and a deck over the lawn.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-05-07",
      source: { system: "hdphotohub", siteId: 2194728 },
    },
  ],

  address: "539 Berkley Pl, Harleysville, PA",
  locality: "Harleysville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A newer end unit with an open, bright main floor — living room, kitchen and dining all in one space — plus a deck and a big shared lawn behind.",
  ],

  images: [
    image("main", "01-front.jpg", "The townhouse and its garages"),
    image("main", "02-entrance.jpg", "The front door"),
    image("main", "03-open-plan.jpg", "The open main floor"),
    image("main", "04-living-room.jpg", "The living room and fireplace"),
    image("main", "05-kitchen.jpg", "The kitchen and island"),
    image("main", "06-dining.jpg", "The dining area"),
    image("main", "07-primary-bath.jpg", "The primary bath"),
    image("main", "08-bedroom.jpg", "A bedroom"),
    image("main", "09-deck.jpg", "The deck over the lawn"),
  ],
};
