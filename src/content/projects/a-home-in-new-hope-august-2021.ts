import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-august-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-august-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-august-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-august-2021",
  title: "A Colonial Estate With Pond and Pool — New Hope",
  description:
    "Real estate photography of a white colonial estate with a fountain pond, in-ground pool and sweeping lawns in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-24",
      source: { system: "hdphotohub", siteId: 350786 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope home in August 2021. The photos show a colonial overlooking a pond with a fountain, a curved pool set in the lawn, a kitchen with a black island and an elegant open staircase.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Pond with a fountain in front of the white colonial home"),
    image("main", "02-photo-02.jpg", "Aerial view of the home with its curved in-ground pool and gardens"),
    image("main", "03-photo-03.jpg", "White colonial with black shutters and Adirondack chairs on the lawn"),
    image("main", "04-photo-04.jpg", "Entry hall with a white staircase and painted blue cabinet"),
    image("main", "05-photo-05.jpg", "Kitchen with a black island, stainless appliances and bright windows"),
    image("main", "06-photo-06.jpg", "Upstairs landing with a white railing overlooking the stairwell"),
    image("main", "07-photo-07.jpg", "Glass door opening onto the back lawn"),
    image("main", "08-photo-08.jpg", "Side view of the home along a tree-lined lawn"),
  ],
};
