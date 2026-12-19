import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/25-hillyer-ln-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/25-hillyer-ln-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/25-hillyer-ln-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "25-hillyer-ln-newtown",
  title: "25 Hillyer Ln, Newtown",
  description:
    "A stone-fronted house in a Newtown community — a beamed family room, a sunroom dining room, and a finished lower level with a bar.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-08-19",
      source: { system: "hdphotohub", siteId: 2453993 },
    },
  ],

  address: "25 Hillyer Ln, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Stacy Hilman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big, carefully finished house in a newer community: a beamed family room with a fireplace, a dining room in a sunroom of windows, a white kitchen, and a lower level with a full bar. The aerial shows the neighbourhood and the open land around it.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its stone front"),
    image("main", "02-living-room.jpg", "The living room and built-ins"),
    image("main", "03-foyer.jpg", "The foyer and dining room"),
    image("main", "04-kitchen.jpg", "The kitchen and island"),
    image("main", "05-family-room.jpg", "The family room under timber beams"),
    image("main", "06-sunroom.jpg", "The sunroom dining room"),
    image("main", "07-patio.jpg", "The patio"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-lower-level.jpg", "The finished lower level and bar"),
    image("main", "10-aerial.jpg", "The community from the air"),
  ],
};
