import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-september-2022-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-september-2022-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-september-2022-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-september-2022-2",
  title: "A Colourful Townhome with a Pool — New Hope",
  description:
    "Real estate photography of a townhome with a white kitchen, colourful living spaces and community pool in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-23",
      source: { system: "hdphotohub", siteId: 745936 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope, PA home in September 2022.",
    "The photos show a gated entry with a teal door, a bright bedroom, a living room with colourful rugs, a dining area with a woven chandelier, a white kitchen and a sparkling pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Gated entry with a teal door and hanging plants"),
    image("main", "02-photo-02.jpg", "Upstairs hall with white doors"),
    image("main", "03-photo-03.jpg", "Bedroom with patterned bedding and a window"),
    image("main", "04-photo-04.jpg", "Living room with a colourful rug and TV"),
    image("main", "05-photo-05.jpg", "Dining area with a woven chandelier"),
    image("main", "06-photo-06.jpg", "White kitchen with open shelves and a farmhouse sink"),
    image("main", "07-photo-07.jpg", "Staircase beside the white kitchen"),
    image("main", "08-photo-08.jpg", "Community pool with lounge chairs"),
  ],
};
