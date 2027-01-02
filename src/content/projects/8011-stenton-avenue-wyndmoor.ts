import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8011-stenton-avenue-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8011-stenton-avenue-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8011-stenton-avenue-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8011-stenton-avenue-wyndmoor",
  title: "8011 Stenton Avenue, Wyndmoor",
  description:
    "Real estate photography of 8011 Stenton Avenue, a white stone colonial with a lamp-lit brick walk, elegant dining room and spa-like bath in Wyndmoor, PA, listed by Team Whetzel. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-09",
      source: { system: "hdphotohub", siteId: 206135 },
    },
  ],

  address: "8011 Stenton Avenue, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 8011 Stenton Avenue for Team Whetzel in February 2021.",
    "The photos show a welcoming living room, a dining room with a chandelier, a glass-tiled bath and a twilight view of the brick entry steps.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a chandelier, cream sofa and large windows"),
    image("main", "02-photo-02.jpg", "White home with a lamppost and brick walk in the snow"),
    image("main", "03-photo-03.jpg", "Bathroom with a glass shower, mosaic tile and round mirror"),
    image("main", "04-photo-04.jpg", "Dining room with a chandelier and patterned wallpaper"),
    image("main", "05-photo-05.jpg", "Side of the home across a snowy garden"),
    image("main", "06-photo-06.jpg", "Starburst ceiling light fixture"),
    image("main", "07-photo-07.jpg", "Foyer with a white staircase and grandfather clock"),
    image("main", "08-photo-08.jpg", "Brick steps and lit windows at sunset"),
  ],
};
