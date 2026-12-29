import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-april-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-april-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-april-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-april-2022",
  title: "Rolling Countryside from Above — New Hope",
  description:
    "Aerial drone photography of rolling wooded countryside, a golf course and secluded homes in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-29",
      source: { system: "hdphotohub", siteId: 556233 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media flew this aerial shoot over New Hope in April 2022.",
    "The photos sweep across fairways, spring woodland, winding lanes and homes tucked into the Bucks County hills.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view across a golf course fairway and wooded hills"),
    image("main", "02-photo-02.jpg", "Aerial view over spring woodland dotted with homes"),
    image("main", "03-photo-03.jpg", "Aerial view of a wooded valley with scattered houses"),
    image("main", "04-photo-04.jpg", "Aerial view of a clearing and lane among the trees"),
    image("main", "05-photo-05.jpg", "Aerial view of a property set within dense woodland"),
    image("main", "06-photo-06.jpg", "Overhead aerial of a winding drive leading to a home and outbuilding"),
    image("main", "07-photo-07.jpg", "Overhead aerial of a home with a circular drive and lawn"),
    image("main", "08-photo-08.jpg", "Aerial view of homes along a wooded hillside"),
  ],
};
