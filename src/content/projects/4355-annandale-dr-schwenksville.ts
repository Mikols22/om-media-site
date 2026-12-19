import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4355-annandale-dr-schwenksville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4355-annandale-dr-schwenksville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4355-annandale-dr-schwenksville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4355-annandale-dr-schwenksville",
  title: "4355 Annandale Dr, Schwenksville",
  description:
    "A brick-front colonial in Schwenksville with a two-storey foyer and family room, a white kitchen and a deck with a covered gazebo.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-05-06",
      source: { system: "hdphotohub", siteId: 261846 },
    },
  ],

  address: "4355 Annandale Dr, Schwenksville, PA",
  locality: "Schwenksville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Susan Langenstein",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big family house on an open lot: a dramatic two-storey foyer and family room, a white kitchen with a breakfast room in navy, and a long deck with a covered dining gazebo.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick-front colonial"),
    image("main", "02-foyer.jpg", "The two-storey foyer"),
    image("main", "03-dining.jpg", "The dining room"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-breakfast.jpg", "The breakfast room"),
    image("main", "06-family-room.jpg", "The family room and fireplace"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-gazebo.jpg", "The covered deck"),
    image("main", "09-rear.jpg", "The back of the house"),
  ],
};
