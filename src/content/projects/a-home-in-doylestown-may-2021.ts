import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-may-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-may-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-may-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-may-2021",
  title: "A Refreshed Ranch with Garden Views — Doylestown",
  description:
    "Photography of a refreshed ranch home with hardwood floors, a stainless kitchen and a double-sink bath in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-05",
      source: { system: "hdphotohub", siteId: 257533 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown home in May 2021.",
    "A ranch set on a green lawn with flowering shrubs, sunny rooms with honey hardwood floors, a kitchen with a built-in refrigerator and a fireplace nook stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home behind a wide lawn and mature trees"),
    image("main", "02-photo-02.jpg", "Side yard with flowering shrubs and evergreens"),
    image("main", "03-photo-03.jpg", "Sunny room with hardwood floors and a window"),
    image("main", "04-photo-04.jpg", "Room with a brick fireplace and bench"),
    image("main", "05-photo-05.jpg", "Kitchen with a stainless built-in refrigerator and teal backsplash"),
    image("main", "06-photo-06.jpg", "Living room with a white fireplace surround and hardwood floors"),
    image("main", "07-photo-07.jpg", "Bathroom with twin pedestal sinks"),
    image("main", "08-photo-08.jpg", "Walk-in closet with white shelving"),
  ],
};
