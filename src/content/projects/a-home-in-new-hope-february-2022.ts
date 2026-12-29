import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-february-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-february-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-february-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-february-2022",
  title: "A Stucco Villa with Garden Terraces — New Hope",
  description:
    "Photography of a stucco villa-style home with terraced gardens, a warm wood-paneled sunroom and twilight views in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-28",
      source: { system: "hdphotohub", siteId: 487772 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope home in February 2022.",
    "The photos show a sunroom with warm wood walls and French doors, a bath with a corner tub, an arched hallway, wooded garden terraces and the house glowing at twilight.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with balconies set among trees on a hillside"),
    image("main", "02-photo-02.jpg", "Sunroom with wood-paneled walls, French doors and armchairs"),
    image("main", "03-photo-03.jpg", "Bathroom with a corner tub and tall mirror"),
    image("main", "04-photo-04.jpg", "Arched hallway leading to a sunlit room"),
    image("main", "05-photo-05.jpg", "Garden terraces with shrubs and trees"),
    image("main", "06-photo-06.jpg", "Stone terrace and lawn in front of the home at dusk"),
    image("main", "07-photo-07.jpg", "Stucco home lit at twilight among trees"),
    image("main", "08-photo-08.jpg", "Twilight view of the home with lit windows"),
  ],
};
