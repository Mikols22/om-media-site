import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/renovated-twin-langhorne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/renovated-twin-langhorne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/renovated-twin-langhorne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmpo1utrq0003l404lqsxmgju. */
export const project: Project = {
  slug: "renovated-twin-langhorne",
  title: "A Renovated Twin — Langhorne",
  description:
    "A twin in Langhorne taken back and rebuilt with two full kitchens, photographed for the developer once the work was done.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-06-15",
      source: { system: "crm", projectId: "cmpo1utrq0003l404lqsxmgju" },
    },
  ],

  locality: "Langhorne, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Christian Evans",
      role: "Developer",
      company: "CRE Development Inc.",
    },
  ],

  intro: [
    "Developer's work, photographed after completion rather than for a sale: the point is the standard of the finish, not the square footage.",
    "Two full kitchens, which is the whole commercial logic of the building and the reason both get photographed properly rather than one being treated as secondary.",
    "Shot vacant and square-on. Nothing is staged, because a developer's record is more useful to the next client when it shows the rooms as built.",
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
