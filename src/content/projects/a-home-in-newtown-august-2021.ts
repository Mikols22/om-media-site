import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-newtown-august-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-newtown-august-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-newtown-august-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-newtown-august-2021",
  title: "A Country Estate With Barn and Pool — Newtown",
  description:
    "Real estate photography of a country estate with a red barn, fenced paddocks, in-ground pool and rolling farmland in Newtown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-09",
      source: { system: "hdphotohub", siteId: 338672 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Newtown estate in August 2021. Ground and aerial views show a red-roofed barn, post-and-rail fenced paddocks, a pool beside the barn and green fields rolling off into the distance.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-roofed barn beyond fenced paddocks and a long drive"),
    image("main", "02-photo-02.jpg", "Aerial view of green fields and hedgerows"),
    image("main", "03-photo-03.jpg", "Overhead aerial view of the house, pool and grounds"),
    image("main", "04-photo-04.jpg", "In-ground pool with the red barn behind a post-and-rail fence"),
    image("main", "05-photo-05.jpg", "Paved drive with a stone wall leading to the home"),
    image("main", "06-photo-06.jpg", "Aerial view of the estate among farmland"),
    image("main", "07-photo-07.jpg", "Aerial view of fields and tree lines"),
    image("main", "08-photo-08.jpg", "Aerial view of rolling countryside to the horizon"),
  ],
};
