import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-march-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-march-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-march-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-march-2022",
  title: "An Art-Filled Home with Jewel-Toned Rooms — Philadelphia",
  description:
    "Photography of an art-filled home with jewel-toned rooms, a brick fireplace and a blue-tiled bath in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-15",
      source: { system: "hdphotohub", siteId: 507385 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia home in March 2022.",
    "The photos show a living room with a fireplace and gallery walls, a kitchen with fresh flowers, a teal library with built-in shelves and a dramatic blue-tiled bathroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bathroom with deep blue tile and a gold mirror"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace, leather chairs and framed art"),
    image("main", "03-photo-03.jpg", "Kitchen island with a vase of flowers and colorful artwork"),
    image("main", "04-photo-04.jpg", "Dining area with built-in shelving and tall windows"),
    image("main", "05-photo-05.jpg", "Family room with a lit fireplace and gallery wall"),
    image("main", "06-photo-06.jpg", "Sitting room with a teal accent wall and artwork"),
    image("main", "07-photo-07.jpg", "Library with deep blue built-in shelves and an armchair"),
    image("main", "08-photo-08.jpg", "Gold starburst light fixture on a white ceiling"),
  ],
};
