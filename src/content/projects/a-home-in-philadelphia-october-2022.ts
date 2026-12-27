import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-october-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-october-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-october-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-october-2022",
  title: "A Sleek Modern Renovation — Philadelphia",
  description:
    "Real estate photography of a modern renovated home with a walnut kitchen and finished lower level in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-03",
      source: { system: "hdphotohub", siteId: 746772 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia, PA home in October 2022.",
    "The photos show a walnut kitchen with a marble island, crisp white rooms, a modern brass chandelier and a finished lower level with lounge and dining space.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Walnut kitchen with a marble island and stools"),
    image("main", "02-photo-02.jpg", "White hallway with a door"),
    image("main", "03-photo-03.jpg", "Staircase with a wood railing"),
    image("main", "04-photo-04.jpg", "Built-in white shelving with decor"),
    image("main", "05-photo-05.jpg", "Modern brass chandelier with glass globes"),
    image("main", "06-photo-06.jpg", "White bathroom with a vanity"),
    image("main", "07-photo-07.jpg", "White cabinetry with folded towels"),
    image("main", "08-photo-08.jpg", "Finished lower level with a sofa and dining table"),
  ],
};
