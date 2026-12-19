import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/77-frankenfield-rd-ottsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/77-frankenfield-rd-ottsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/77-frankenfield-rd-ottsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "77-frankenfield-rd-ottsville",
  title: "77 Frankenfield Rd, Ottsville",
  description:
    "A new modern farmhouse on open land in Ottsville — black and white board and batten, a glass-walled great room, and a kitchen built for cooking.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-10-02",
      source: { system: "hdphotohub", siteId: 2562354 },
    },
  ],

  address: "77 Frankenfield Rd, Ottsville, PA",
  locality: "Ottsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Ewa Sadok",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A new build, so the photographs are about the design: two sharp gables in white board and batten with black windows, a great room glazed to the fields with a black panelled fireplace wall, and a kitchen with a long island and a double range. The aerial at dusk shows how much land comes with it.",
  ],

  images: [
    image("main", "01-aerial-dusk.jpg", "The house on its land at dusk from the air"),
    image("main", "02-dusk.jpg", "The front at dusk"),
    image("main", "03-front.jpg", "The modern farmhouse front"),
    image("main", "04-entrance.jpg", "The entrance and its glass doors"),
    image("main", "05-great-room.jpg", "The great room and its glass wall"),
    image("main", "06-fireplace.jpg", "The black panelled fireplace wall"),
    image("main", "07-kitchen.jpg", "The kitchen and its long island"),
    image("main", "08-range.jpg", "The double range"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-primary-bath.jpg", "The primary bath in black and marble"),
  ],
};
