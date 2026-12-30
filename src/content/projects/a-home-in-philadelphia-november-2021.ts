import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-november-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-november-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-november-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-november-2021",
  title: "A Modern Treetop Home — Philadelphia",
  description:
    "Photography of a modern home with a stone fireplace, floating stairs and a treetop deck in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-12",
      source: { system: "hdphotohub", siteId: 422112 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia home in November 2021. The photos show a floating wood staircase against stone, a crisp white kitchen, a double-height stone fireplace and a deck looking out over the treetops.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Floating wood staircase beside a stone wall"),
    image("main", "02-photo-02.jpg", "Dining area with a round white table beside the kitchen island"),
    image("main", "03-photo-03.jpg", "Bedroom with a built-in bed and a window"),
    image("main", "04-photo-04.jpg", "Front entry with wood panelling and a glass door"),
    image("main", "05-photo-05.jpg", "Deck overlooking the treetops"),
    image("main", "06-photo-06.jpg", "Living room with a double-height stone fireplace and leather chairs"),
    image("main", "07-photo-07.jpg", "White kitchen with a long island and bar stools"),
    image("main", "08-photo-08.jpg", "Primary bedroom with a wood accent wall and sliding doors"),
  ],
};
