import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-vernon-october-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-vernon-october-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-vernon-october-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-vernon-october-2022",
  title: "A Stone Manor in Autumn Colour — New Vernon",
  description:
    "Real estate photography of a stone manor with a library, grand staircase and chef's kitchen on wooded grounds in New Vernon, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-27",
      source: { system: "hdphotohub", siteId: 779375 },
    },
  ],

  locality: "New Vernon, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Vernon, NJ estate in October 2022.",
    "Highlights include a stone manor framed by autumn foliage, a wood-panelled library, a sweeping staircase and a large white kitchen with a long island.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the stone manor in autumn foliage"),
    image("main", "02-photo-02.jpg", "Dormer and cedar roof among autumn leaves"),
    image("main", "03-photo-03.jpg", "Stone manor with a front lawn and gravel drive"),
    image("main", "04-photo-04.jpg", "Stone garage wing with multiple doors"),
    image("main", "05-photo-05.jpg", "Kitchen faucet over a stone sink"),
    image("main", "06-photo-06.jpg", "Wood-panelled library with leather chairs and built-ins"),
    image("main", "07-photo-07.jpg", "Grand staircase with a runner and hardwood floors"),
    image("main", "08-photo-08.jpg", "White kitchen with a long island, bar stools and beams"),
  ],
};
