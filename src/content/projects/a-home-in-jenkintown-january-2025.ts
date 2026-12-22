import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-jenkintown-january-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-jenkintown-january-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-jenkintown-january-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-jenkintown-january-2025",
  title: "A Colorful Home with a Sunroom — Jenkintown",
  description:
    "Real estate photography of a home with a bright sunroom, wood-paneled stair hall and checkerboard-floor kitchen in Jenkintown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2025",
      date: "2025-01-12",
      source: { system: "hdphotohub", siteId: 1914063 },
    },
  ],

  locality: "Jenkintown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Jenkintown home in January 2025.",
    "The photos show a light-filled sunroom with a pink rug and blue sofa, a warm wood-paneled stairway, a kitchen with checkerboard floors and stainless appliances, a navy dressing room and a red-sided exterior.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of the home with mature evergreens and a winter lawn"),
    image("main", "02-photo-02.jpg", "Sunroom with a wall of windows, a blue sofa and a pink patterned rug"),
    image("main", "03-photo-03.jpg", "Wood-paneled stair hall with a modern railing and colorful artwork"),
    image("main", "04-photo-04.jpg", "Kitchen with white cabinets, stainless appliances and a checkerboard floor"),
    image("main", "05-photo-05.jpg", "Dressing room with navy built-ins, a window seat and hanging clothes"),
    image("main", "06-photo-06.jpg", "Bathroom with a glass shower and wood vanity"),
    image("main", "07-photo-07.jpg", "Rear of the red-sided home with a bank of windows"),
    image("main", "08-photo-08.jpg", "Closet with hanging clothes and a green dresser"),
  ],
};
