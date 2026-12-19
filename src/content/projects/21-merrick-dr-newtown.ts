import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/21-merrick-dr-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/21-merrick-dr-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/21-merrick-dr-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "21-merrick-dr-newtown",
  title: "21 Merrick Dr, Newtown",
  description:
    "A stone estate in Newtown with a converted barn — a coffered great room, a wine cellar, a golf simulator, and grounds lit at dusk.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-01-05",
      source: { system: "hdphotohub", siteId: 2724066 },
    },
  ],

  address: "21 Merrick Dr, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Shot at twilight first, because a stone house with this many windows is at its best lit from within, and the converted barn alongside glows the same way. Inside, the house moves from formal rooms in panelling and plaster to a great room under coffered beams, and then down to a lower level with a stone wine cellar and a golf simulator.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The stone house at dusk"),
    image("main", "02-barn-dusk.jpg", "The barn at dusk"),
    image("main", "03-aerial.jpg", "The estate from the air at dusk"),
    image("main", "04-front.jpg", "The stone front"),
    image("main", "05-foyer.jpg", "The foyer and stair"),
    image("main", "06-dining.jpg", "The dining room under its ceiling medallion"),
    image("main", "07-music-room.jpg", "The music room and fireplace"),
    image("main", "08-great-room.jpg", "The great room under coffered beams"),
    image("main", "09-kitchen.jpg", "The kitchen"),
    image("main", "10-wine-cellar.jpg", "The wine cellar"),
    image("main", "11-golf-simulator.jpg", "The golf simulator room"),
    image("main", "12-primary-bath.jpg", "The primary bath"),
  ],
};
