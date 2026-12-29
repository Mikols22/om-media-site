import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-trenton-april-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-trenton-april-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-trenton-april-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-trenton-april-2022",
  title: "A Brick Townhome with a White Kitchen — Trenton",
  description:
    "Photography of a brick townhome with a fireplace living room, a white kitchen with a large island and a patio garden in Trenton, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-12",
      source: { system: "hdphotohub", siteId: 532606 },
    },
  ],

  locality: "Trenton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Trenton townhome in April 2022.",
    "Highlights include a living room with a white fireplace, a bright white kitchen with an island and pendant lights, a wallpapered powder room and a furnished rear patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick townhome with landscaped front garden"),
    image("main", "02-photo-02.jpg", "Living room with a white fireplace and wall-mounted television"),
    image("main", "03-photo-03.jpg", "Dining area beside the white kitchen with a chandelier"),
    image("main", "04-photo-04.jpg", "White kitchen with a large island, quartz counters and pendant lights"),
    image("main", "05-photo-05.jpg", "Powder room with birch-tree wallpaper and a vessel sink"),
    image("main", "06-photo-06.jpg", "Walk-in closet with built-in shelving"),
    image("main", "07-photo-07.jpg", "Bedroom with soft pink walls and a patterned rug"),
    image("main", "08-photo-08.jpg", "Rear patio with orange-cushioned chairs"),
  ],
};
