import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-may-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-may-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-may-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-may-2023",
  title: "A Fireside Condo with Woodland Views — New Hope",
  description:
    "Photography of a condo with a fireplace, sunny kitchen and wooded garden paths in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-09",
      source: { system: "hdphotohub", siteId: 963022 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope home in May 2023.",
    "The photos show a brick building on a green lawn, an open living room with a fireplace and balcony door, a white kitchen with yellow walls, a bedroom with a quilt and lush woodland trails nearby.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick condo building on a green lawn"),
    image("main", "02-photo-02.jpg", "Entry door and stairway"),
    image("main", "03-photo-03.jpg", "Living room with fireplace and balcony door"),
    image("main", "04-photo-04.jpg", "Open living and dining area with fireplace"),
    image("main", "05-photo-05.jpg", "White kitchen with yellow walls"),
    image("main", "06-photo-06.jpg", "Bedroom with quilt and wood dresser"),
    image("main", "07-photo-07.jpg", "Woodland path through green undergrowth"),
    image("main", "08-photo-08.jpg", "Stone path through a lush garden"),
  ],
};
