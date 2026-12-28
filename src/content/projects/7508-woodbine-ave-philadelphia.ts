import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7508-woodbine-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7508-woodbine-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7508-woodbine-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7508-woodbine-ave-philadelphia",
  title: "7508 Woodbine Ave, Philadelphia",
  description:
    "Real estate photography of 7508 Woodbine Ave, a renovated brick twin in Overbrook, Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-15",
      source: { system: "hdphotohub", siteId: 614460 },
    },
  ],

  address: "7508 Woodbine Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 7508 Woodbine Ave in June 2022.",
    "The photos show a brick home with gardens, freshly finished rooms with light wood floors, a white kitchen with patterned tile, a white bath and a rear garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick twin with landscaped gardens"),
    image("main", "02-photo-02.jpg", "Open room with light wood floors"),
    image("main", "03-photo-03.jpg", "Kitchen with white cabinets and open living area"),
    image("main", "04-photo-04.jpg", "Kitchen with pendant lights and patterned tile floor"),
    image("main", "05-photo-05.jpg", "Lower-level room with light wood floors"),
    image("main", "06-photo-06.jpg", "White tiled bathroom with a tub"),
    image("main", "07-photo-07.jpg", "Bedroom with a window and light floors"),
    image("main", "08-photo-08.jpg", "Rear of the brick homes with garages"),
  ],
};
