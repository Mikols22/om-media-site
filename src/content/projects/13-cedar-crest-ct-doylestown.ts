import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/13-cedar-crest-ct-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/13-cedar-crest-ct-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/13-cedar-crest-ct-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "13-cedar-crest-ct-doylestown",
  title: "13 Cedar Crest Ct, Doylestown",
  description:
    "A colonial on a cul-de-sac in Doylestown with a sunroom, a family room with a stone fireplace, and a big deck over the garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-07-17",
      source: { system: "hdphotohub", siteId: 2384413 },
    },
  ],

  address: "13 Cedar Crest Ct, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A well-kept family house with lots of light — a sunroom, a vaulted family room around a stone fireplace, a white kitchen — and a deck over a private, planted yard.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its gardens"),
    image("main", "02-foyer.jpg", "The two-storey foyer"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-sunroom.jpg", "The sunroom"),
    image("main", "07-family-room.jpg", "The family room and stone fireplace"),
    image("main", "08-primary-bath.jpg", "The primary bath"),
    image("main", "09-deck.jpg", "The deck"),
    image("main", "10-aerial.jpg", "The neighbourhood from the air"),
  ],
};
