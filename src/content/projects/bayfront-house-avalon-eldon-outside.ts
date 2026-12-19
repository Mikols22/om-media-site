import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/bayfront-house-avalon-eldon-outside";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/bayfront-house-avalon-eldon-outside/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/bayfront-house-avalon-eldon-outside.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "bayfront-house-avalon-eldon-outside",
  title: "A Lagoon House — Avalon",
  description:
    "A house on a lagoon in Avalon built by Eldon Builders with interiors by Outside Interiors — navy and white, a timber ceiling, and a pool on the lagoon.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2022-11-30",
      source: { system: "hdphotohub", siteId: 746780 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["interior-design", "commercial"],
  services: ["Architectural photography", "Aerial photography", "Interior photography"],

  credits: [
    {
      name: "Allison Morgan",
      role: "Interior Designer",
      company: "Outside Interiors",
    },
    {
      name: "Nate Eldon",
      role: "Builder",
      company: "Eldon Builders",
    },
  ],

  intro: [
    "The house sits on a lagoon with its own dock, so the exteriors are flown: the house among its neighbours, the pool deck over the water, and the whole bay behind. From the street it is a big shingle house with layered porches, shot square on.",
    "Inside, the designers kept to navy and white with a warm timber ceiling in the great room, a navy bar, and a stair that is photographed straight down its well. The interiors face the water wherever they can, because that is the house's reason for being.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The house and its pool on the lagoon"),
    image("main", "02-aerial-overhead.jpg", "The house and docks from directly above"),
    image("main", "03-pool.jpg", "The pool deck and the house"),
    image("main", "04-street.jpg", "The house from the street"),
    image("main", "05-great-room.jpg", "The great room under a timber ceiling"),
    image("main", "06-dining.jpg", "A long dining table facing the water"),
    image("main", "07-kitchen.jpg", "The kitchen in navy and white"),
    image("main", "08-bar.jpg", "The navy bar"),
    image("main", "09-stair.jpg", "The stair from above"),
    image("main", "10-porch.jpg", "The covered porch over the lagoon"),
    image("main", "11-bedroom.jpg", "A bedroom in blue and white"),
  ],
};
