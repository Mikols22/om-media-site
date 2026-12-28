import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-jersey-city-july-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-jersey-city-july-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-jersey-city-july-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-jersey-city-july-2022",
  title: "A Sunny Family Home — Jersey City",
  description:
    "Interior and exterior photography of a two-story home with hardwood floors and a backyard patio in Jersey City, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-20",
      source: { system: "hdphotohub", siteId: 660480 },
    },
  ],

  locality: "Jersey City, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Jersey City home in July 2022.",
    "The photos show a soft green living room, a dining room with a crystal chandelier, a colourful family room and a patio set among greenery.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story home with a front garden and fence"),
    image("main", "02-photo-02.jpg", "Living room with pale green walls and hardwood floors"),
    image("main", "03-photo-03.jpg", "Dining room with a crystal chandelier and kitchen beyond"),
    image("main", "04-photo-04.jpg", "Wood staircase with white walls"),
    image("main", "05-photo-05.jpg", "Bedroom with a yellow-and-purple bedspread"),
    image("main", "06-photo-06.jpg", "Family room with a colourful rug and toy shelves"),
    image("main", "07-photo-07.jpg", "Backyard patio with a dining set and umbrella"),
    image("main", "08-photo-08.jpg", "Rear of the home with a deck and greenery"),
  ],
};
