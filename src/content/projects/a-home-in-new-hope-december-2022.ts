import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-december-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-december-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-december-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-december-2022",
  title: "A Bright Colonial with Village Views — New Hope",
  description:
    "Real estate photography of a white colonial with a white kitchen, game room and aerial views over New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2022",
      date: "2022-12-05",
      source: { system: "hdphotohub", siteId: 750704 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope, PA home in December 2022.",
    "Highlights include a white colonial with a two-car garage, a bright dining room and kitchen, a game room and a twilight aerial of the town.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial with a two-car garage"),
    image("main", "02-photo-02.jpg", "Dining area with a white table and chandelier"),
    image("main", "03-photo-03.jpg", "White kitchen with an island and sunroom beyond"),
    image("main", "04-photo-04.jpg", "Game room with a pool table and dining table"),
    image("main", "05-photo-05.jpg", "Bedroom with green walls and a wooden bed"),
    image("main", "06-photo-06.jpg", "Yard with a white fence and tall trees"),
    image("main", "07-photo-07.jpg", "Aerial view of the home and its lot"),
    image("main", "08-photo-08.jpg", "Twilight aerial view over town"),
  ],
};
