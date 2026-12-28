import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-lansdale-june-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-lansdale-june-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-lansdale-june-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-lansdale-june-2022",
  title: "A Brick Split-Level with a Game Room — Lansdale",
  description:
    "Interior and exterior photography of a brick split-level home with a game room and garden setting in Lansdale, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-20",
      source: { system: "hdphotohub", siteId: 604470 },
    },
  ],

  locality: "Lansdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Lansdale home in June 2022.",
    "The photos show a brick home behind a mature tree, a bright office with modern art, a family room with a pool table, a kitchen with dark cabinets and a rear garage entry.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick split-level behind a mature tree"),
    image("main", "02-photo-02.jpg", "Office with a desk and abstract art"),
    image("main", "03-photo-03.jpg", "Family room with a pool table and sliding door"),
    image("main", "04-photo-04.jpg", "Bright empty room with hardwood floors"),
    image("main", "05-photo-05.jpg", "Kitchen with dark cabinets and a wall oven"),
    image("main", "06-photo-06.jpg", "Laundry and utility area"),
    image("main", "07-photo-07.jpg", "Wood stairs beside an exposed brick wall"),
    image("main", "08-photo-08.jpg", "Rear of the brick home with a garage"),
  ],
};
