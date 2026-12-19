import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/400-frankford-ave-blackwood";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/400-frankford-ave-blackwood/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/400-frankford-ave-blackwood.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "400-frankford-ave-blackwood",
  title: "400 Frankford Ave, Blackwood",
  description:
    "A split-level in Blackwood on a corner lot — an updated kitchen, hardwood floors and a big back yard.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-08-18",
      source: { system: "hdphotohub", siteId: 350051 },
    },
  ],

  address: "400 Frankford Ave, Blackwood, NJ",
  locality: "Blackwood, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A straightforward family house in a quiet South Jersey neighbourhood, shot bright and clean: an updated kitchen, hardwood floors, a lower-level family room and a deep, open yard.",
  ],

  images: [
    image("main", "01-front.jpg", "The split-level and its lawn"),
    image("main", "02-door.jpg", "The front door"),
    image("main", "03-family-room.jpg", "The family room"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-bedroom.jpg", "A bedroom"),
    image("main", "07-bath.jpg", "The bath"),
    image("main", "08-yard.jpg", "The back yard"),
  ],
};
