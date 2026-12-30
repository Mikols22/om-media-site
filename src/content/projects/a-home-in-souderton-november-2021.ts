import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-souderton-november-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-souderton-november-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-souderton-november-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-souderton-november-2021",
  title: "A Cozy Ranch with Autumn Gardens — Souderton",
  description:
    "Photography of a ranch home with a garage, a brick walkway and warm wood interiors in Souderton, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-10",
      source: { system: "hdphotohub", siteId: 419102 },
    },
  ],

  locality: "Souderton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Souderton home in November 2021. The photos show a cream ranch on a green lawn under red autumn trees, a kitchen with wood cabinetry and a bright family room filled with collected treasures.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front door with a storm door and an armchair"),
    image("main", "02-photo-02.jpg", "Sitting room with framed photos and a red armchair"),
    image("main", "03-photo-03.jpg", "Bedroom with a blue quilt and wood furniture"),
    image("main", "04-photo-04.jpg", "Hobby room with shelves of models"),
    image("main", "05-photo-05.jpg", "Kitchen with wood cabinets and stainless appliances"),
    image("main", "06-photo-06.jpg", "Family room with a blue sofa and ceiling fan"),
    image("main", "07-photo-07.jpg", "Ranch home on a lawn with red autumn trees"),
    image("main", "08-photo-08.jpg", "Brick walkway and white railing leading to the front door"),
  ],
};
