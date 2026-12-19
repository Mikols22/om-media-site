import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1629-terrace-dr-maple-glen";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1629-terrace-dr-maple-glen/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1629-terrace-dr-maple-glen.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1629-terrace-dr-maple-glen",
  title: "1629 Terrace Dr, Maple Glen",
  description:
    "A renovated ranch house in Maple Glen with a white kitchen, a brick fireplace under skylights, and a pine-panelled sunroom onto a big yard.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-09-05",
      source: { system: "hdphotohub", siteId: 2481191 },
    },
  ],

  address: "1629 Terrace Dr, Maple Glen, PA",
  locality: "Maple Glen, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Katz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An updated single-storey house, photographed bright and empty with light staging. The family room with its brick fireplace and skylights, and the pine-ceilinged sunroom, are the rooms with character; the big, private back yard is the rest of the story.",
  ],

  images: [
    image("main", "01-front.jpg", "The ranch house and its drive"),
    image("main", "02-living-room.jpg", "The living room"),
    image("main", "03-dining.jpg", "The dining area"),
    image("main", "04-kitchen.jpg", "The white kitchen"),
    image("main", "05-family-room.jpg", "The family room and brick fireplace"),
    image("main", "06-sunroom.jpg", "The pine-ceilinged sunroom"),
    image("main", "07-bedroom.jpg", "A bedroom"),
    image("main", "08-yard.jpg", "The back yard"),
  ],
};
