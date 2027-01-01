import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-april-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-april-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-april-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-april-2021",
  title: "A Storybook Tudor with a Beamed Kitchen — Doylestown",
  description:
    "Photography of a storybook Tudor-style home with a wood-beamed kitchen, floral-papered bath and private patio in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-16",
      source: { system: "hdphotohub", siteId: 245642 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown home in April 2021.",
    "Half-timbered Tudor details, a kitchen under wood beams, a vaulted bedroom with a wood-plank ceiling and a fenced patio with loungers stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Tudor-style home with half-timbering and front steps"),
    image("main", "02-photo-02.jpg", "Barn-style door detail"),
    image("main", "03-photo-03.jpg", "Bathroom with dark floral wallpaper"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and a beamed ceiling"),
    image("main", "05-photo-05.jpg", "Vaulted bedroom with a wood-plank ceiling"),
    image("main", "06-photo-06.jpg", "Octagonal stained-glass window"),
    image("main", "07-photo-07.jpg", "Tudor gable framed by spring trees"),
    image("main", "08-photo-08.jpg", "Fenced patio with two lounge chairs"),
  ],
};
