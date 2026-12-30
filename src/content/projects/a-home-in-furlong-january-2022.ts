import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-furlong-january-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-furlong-january-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-furlong-january-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-furlong-january-2022",
  title: "A Classic Brick Colonial — Furlong",
  description:
    "Photography of a brick colonial home in Furlong, PA, with a finished lower level, a soft blue family room and a light-filled primary bedroom, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2022",
      date: "2022-01-31",
      source: { system: "hdphotohub", siteId: 464968 },
    },
  ],

  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Furlong home in January 2022. The photos show a brick colonial facade in the snow, a finished lower level with a fireplace media wall and calm blue-grey bedrooms with vaulted ceilings.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial home with black shutters on a snowy street"),
    image("main", "02-photo-02.jpg", "Finished lower level with a media wall, fireplace and sectional sofa"),
    image("main", "03-photo-03.jpg", "Blue family room with a grey sectional and a tufted ottoman"),
    image("main", "04-photo-04.jpg", "Home office with a white desk under a vaulted ceiling"),
    image("main", "05-photo-05.jpg", "Primary bedroom with soft blue walls and a mounted TV"),
    image("main", "06-photo-06.jpg", "Laundry area with stacked machines beside a hallway"),
    image("main", "07-photo-07.jpg", "Bathroom with a wood vanity and patterned shower curtain"),
    image("main", "08-photo-08.jpg", "Detached garage with a white door and a driveway"),
  ],
};
