import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3711-spring-garden-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3711-spring-garden-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3711-spring-garden-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3711-spring-garden-st-philadelphia",
  title: "3711 Spring Garden St, Philadelphia",
  description:
    "Real estate photography of 3711 Spring Garden St, a Victorian rowhome with a garden pergola, library dining room and tiled bath in Philadelphia, PA, listed by Melanie Stecura.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-13",
      source: { system: "hdphotohub", siteId: 242328 },
    },
  ],

  address: "3711 Spring Garden St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melanie Stecura",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3711 Spring Garden St in Philadelphia in April 2021.",
    "A wrought-iron fenced garden, a dining room lined with bookshelves, a patio under a wood pergola and a white bath with hex-tile floors stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Victorian rowhome with a porch and wrought-iron fence"),
    image("main", "02-photo-02.jpg", "Dining room with bookshelves and a globe pendant"),
    image("main", "03-photo-03.jpg", "Patio with chairs under a wood pergola"),
    image("main", "04-photo-04.jpg", "Bathroom with hex-tile floors and a glass shower"),
    image("main", "05-photo-05.jpg", "Office with a desk and hardwood floors"),
    image("main", "06-photo-06.jpg", "Bedroom with a dresser and white bedding"),
    image("main", "07-photo-07.jpg", "Hallway with a framed landscape view"),
    image("main", "08-photo-08.jpg", "Entry with a tall wood door and staircase"),
  ],
};
