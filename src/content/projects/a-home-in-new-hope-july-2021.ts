import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-july-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-july-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-july-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-july-2021",
  title: "A Designer Farmhouse With a Barn-Door Bar — New Hope",
  description:
    "Real estate photography of a designer home with a sunlit living room, white kitchen and reclaimed-wood bar room in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-06",
      source: { system: "hdphotohub", siteId: 305360 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope home in July 2021. The photos show a window-wrapped living room with a fireplace, a white kitchen with globe pendants, a serene bedroom and a reclaimed-wood bar room behind black barn doors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room wrapped in windows with a fireplace and patterned chairs"),
    image("main", "02-photo-02.jpg", "White kitchen with a large island, bar stools and globe pendants"),
    image("main", "03-photo-03.jpg", "Bedroom with grey walls, a sofa and bright windows"),
    image("main", "04-photo-04.jpg", "Powder room with a dark vanity and patterned wallpaper"),
    image("main", "05-photo-05.jpg", "Reclaimed-wood bar room with black barn doors"),
    image("main", "06-photo-06.jpg", "Built-in bar with open shelves behind black barn doors"),
    image("main", "07-photo-07.jpg", "Shower clad in grey tile"),
    image("main", "08-photo-08.jpg", "Grey-painted stairway beneath an arched window"),
  ],
};
