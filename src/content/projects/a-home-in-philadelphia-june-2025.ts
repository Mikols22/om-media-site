import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-june-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-june-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-june-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-june-2025",
  title: "A Modern Rowhome with a Rooftop Deck — Philadelphia",
  description:
    "Real estate photography of a modern Philadelphia rowhome with a quartz-island kitchen, hardwood floors and a rooftop deck in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2025",
      date: "2025-06-04",
      source: { system: "hdphotohub", siteId: 2274624 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia rowhome in June 2025.",
    "The photos show espresso cabinetry with a white quartz island, warm hardwood floors throughout, a glass-enclosed shower and a private rooftop deck with city views.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick and panel façade of the rowhome on a city street"),
    image("main", "02-photo-02.jpg", "Empty room with hardwood floors and two windows"),
    image("main", "03-photo-03.jpg", "Kitchen with espresso cabinets, white island and a modern staircase"),
    image("main", "04-photo-04.jpg", "Rooftop deck with open views over the neighbourhood"),
    image("main", "05-photo-05.jpg", "Bedroom with hardwood floors, a closet and natural light"),
    image("main", "06-photo-06.jpg", "Kitchen with white quartz island, stainless range and pendant lights"),
    image("main", "07-photo-07.jpg", "Kitchen with stainless refrigerator, dark cabinets and hardwood floors"),
    image("main", "08-photo-08.jpg", "White-tiled bathroom with a glass shower and floating vanity"),
  ],
};
