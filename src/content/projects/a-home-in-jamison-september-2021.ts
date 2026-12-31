import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-jamison-september-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-jamison-september-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-jamison-september-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-jamison-september-2021",
  title: "A Country Farmhouse and Barn — Jamison",
  description:
    "Real estate photography of a white country farmhouse with a barn, rolling pastures and stone garden paths in Jamison, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-21",
      source: { system: "hdphotohub", siteId: 378409 },
    },
  ],

  locality: "Jamison, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Jamison farmhouse in September 2021. Aerial views show rolling green pastures around the house, and inside there is a checkerboard-floored dining room, a barn with wooden stalls and bright, airy bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the farmhouse among rolling green fields and tree lines"),
    image("main", "02-photo-02.jpg", "Aerial view of the white farmhouse with gardens and a circular drive"),
    image("main", "03-photo-03.jpg", "Aerial view across open pastures and hedgerows"),
    image("main", "04-photo-04.jpg", "Flagstone garden path with flowering plants overlooking open meadow"),
    image("main", "05-photo-05.jpg", "Barn interior with wooden stalls and a concrete aisle"),
    image("main", "06-photo-06.jpg", "Dining room with a black-and-white checkerboard floor and brass chandelier"),
    image("main", "07-photo-07.jpg", "Bedroom with a quilted bed, wood trim and a wall-mounted TV"),
    image("main", "08-photo-08.jpg", "Bedroom with tall windows, grey curtains and a ceiling fan"),
  ],
};
