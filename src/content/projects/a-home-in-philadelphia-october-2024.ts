import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-october-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-october-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-october-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-october-2024",
  title: "A Sleek City Residence with a Lap Pool — Philadelphia",
  description:
    "Real estate photography of a modern Philadelphia residence with floor-to-ceiling windows, a marble bath and building amenities including a fitness center and an indoor lap pool, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-05",
      source: { system: "hdphotohub", siteId: 1767668 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia residence in October 2024.",
    "The photos show a glass-walled entry, an open living space with floor-to-ceiling windows, a dark-wood kitchen with stone counters, a marble bath, a fitness center and an indoor lap pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Glass-walled building entry with planters and a covered walkway"),
    image("main", "02-photo-02.jpg", "Open living area with floor-to-ceiling windows and wood floors"),
    image("main", "03-photo-03.jpg", "Kitchen with dark cabinets, stone counters and pendant lights"),
    image("main", "04-photo-04.jpg", "Bathroom with a glass shower and dark vanity"),
    image("main", "05-photo-05.jpg", "Marble bathroom with a soaking tub and shower"),
    image("main", "06-photo-06.jpg", "Hallway with white walls leading to a kitchen"),
    image("main", "07-photo-07.jpg", "Fitness center with weight machines and large windows"),
    image("main", "08-photo-08.jpg", "Indoor lap pool with lane lines"),
  ],
};
