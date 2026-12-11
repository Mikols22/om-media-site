import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/135-w-maple-ave-langhorne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/135-w-maple-ave-langhorne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/135-w-maple-ave-langhorne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmpo1utrq0003l404lqsxmgju. */
export const project: Project = {
  slug: "135-w-maple-ave-langhorne",
  title: "135 W Maple Ave, Langhorne",
  description:
    "A renovated twin in Langhorne with two full kitchens, photographed vacant after the work was finished.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-06-15",
      source: { system: "crm", projectId: "cmpo1utrq0003l404lqsxmgju" },
    },
  ],

  address: "135 W Maple Ave, Langhorne, PA",
  locality: "Langhorne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Christian Evans",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Blue clapboard, renovated through and empty, with two complete kitchens — one blue, one white — because it is two units.",
    "An empty house gives you nothing to hide behind. These are shot square, lit evenly, and left alone.",
    "The copper sink and the stone-tiled shower are the two places money was clearly spent.",
  ],

  images: [
    image("main", "01-house-street.jpg", "The blue clapboard house from the street"),
    image("main", "02-house-side.jpg", "The house from the side with its porch"),
    image("main", "03-blue-kitchen.jpg", "The blue kitchen with granite and stainless"),
    image("main", "04-stone-fireplace.jpg", "The living room's stone fireplace"),
    image("main", "05-copper-sink.jpg", "A copper sink set into the blue kitchen run"),
    image("main", "06-white-kitchen.jpg", "The white kitchen in the second unit"),
    image("main", "07-living-empty.jpg", "An empty living room with a ceiling fan"),
    image("main", "08-stone-shower.jpg", "The stone-tiled shower"),
    image("main", "09-attic-room.jpg", "An attic room under the roof slope"),
    image("main", "10-covered-porch.jpg", "The covered porch along the front"),
  ],
};
