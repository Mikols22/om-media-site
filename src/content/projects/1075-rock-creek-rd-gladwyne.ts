import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1075-rock-creek-rd-gladwyne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1075-rock-creek-rd-gladwyne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1075-rock-creek-rd-gladwyne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1075-rock-creek-rd-gladwyne",
  title: "1075 Rock Creek Rd, Gladwyne",
  description:
    "A gated stone manor in Gladwyne — formal rooms, a big white kitchen under a crystal chandelier, and a lower level with a games room.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-08-03",
      source: { system: "hdphotohub", siteId: 1068168 },
    },
  ],

  address: "1075 Rock Creek Rd, Gladwyne, PA",
  locality: "Gladwyne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Jordan Wiener",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A newer stone house behind iron gates, photographed at dusk and by day. Inside, everything is large and bright: a two-storey foyer, a kitchen with a huge island and a chandelier of crystal rods over the breakfast table, and a lower level with shuffleboard and a bar.",
  ],

  images: [
    image("main", "01-aerial-dusk.jpg", "The estate at dusk from the air"),
    image("main", "02-dusk.jpg", "The stone house at dusk"),
    image("main", "03-front.jpg", "The stone front behind its gates"),
    image("main", "04-foyer.jpg", "The two-storey foyer"),
    image("main", "05-living-room.jpg", "The living room"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-kitchen.jpg", "The kitchen and its island"),
    image("main", "08-dining-crystal.jpg", "The breakfast room under a crystal chandelier"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-games-room.jpg", "The lower-level games room"),
  ],
};
