import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-stockton-september-2022-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-stockton-september-2022-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-stockton-september-2022-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-stockton-september-2022-2",
  title: "A Stone Farmhouse by the Bluffs — Stockton",
  description:
    "Real estate photography of a stone farmhouse with a fireplace and wooded grounds beneath a rocky bluff in Stockton, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-15",
      source: { system: "hdphotohub", siteId: 744346 },
    },
  ],

  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Stockton, NJ home in September 2022.",
    "The photos show a stone farmhouse set against a wooded bluff, a home office, a kitchen opening to the dining room and a stone fireplace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Upstairs hallway with sage-green walls and wood trim"),
    image("main", "02-photo-02.jpg", "Home office with a desk and guitar"),
    image("main", "03-photo-03.jpg", "Side path between the house and wooded hillside"),
    image("main", "04-photo-04.jpg", "Kitchen with stainless appliances and a dining room beyond"),
    image("main", "05-photo-05.jpg", "Stone fireplace with a yellow chair"),
    image("main", "06-photo-06.jpg", "Stone farmhouse beneath a wooded bluff"),
    image("main", "07-photo-07.jpg", "Garden path and lawn beside the house"),
    image("main", "08-photo-08.jpg", "Farmhouse and fence at the edge of the woods"),
  ],
};
