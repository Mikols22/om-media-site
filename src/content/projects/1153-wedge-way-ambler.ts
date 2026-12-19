import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1153-wedge-way-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1153-wedge-way-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1153-wedge-way-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1153-wedge-way-ambler",
  title: "1153 Wedge Way, Ambler",
  description:
    "A colonial in Ambler with a blue dining room, a family room lined with books, a home theatre and a patio with an outdoor fireplace.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-02-15",
      source: { system: "hdphotohub", siteId: 840159 },
    },
  ],

  address: "1153 Wedge Way, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big, traditional family house in a new-ish neighbourhood: a deep blue dining room, a family room lined with bookshelves around a fireplace, a breakfast room in terracotta, and a lower level with a tiered home theatre.",
  ],

  images: [
    image("main", "01-front.jpg", "The colonial across its lawn"),
    image("main", "02-aerial.jpg", "The house from the air"),
    image("main", "03-foyer.jpg", "The foyer"),
    image("main", "04-dining.jpg", "The dining room in blue"),
    image("main", "05-family-room.jpg", "The family room and its library walls"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-breakfast.jpg", "The breakfast room"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-primary-bath.jpg", "The primary bath"),
    image("main", "10-theater.jpg", "The home theatre"),
  ],
};
