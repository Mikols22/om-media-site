import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-sellersville-march-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-sellersville-march-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-sellersville-march-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-sellersville-march-2025",
  title: "A Warm Cedar-and-Brick Retreat — Sellersville",
  description:
    "Real estate photography of a wooded home with cedar ceilings, a brick hearth and an open dining room in Sellersville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2025",
      date: "2025-03-06",
      source: { system: "hdphotohub", siteId: 2030668 },
    },
  ],

  locality: "Sellersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Sellersville home in March 2025.",
    "The photos show the home in its wooded setting, a wood-panelled stair, a family room with a cedar ceiling and brick hearth, bright bedrooms with hardwood floors and aerial views of the property.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home set among trees with a wide front lawn"),
    image("main", "02-photo-02.jpg", "Wood-panelled staircase beside a front door"),
    image("main", "03-photo-03.jpg", "Family room with a cedar ceiling, brick hearth and round rug"),
    image("main", "04-photo-04.jpg", "Bedroom with a ceiling fan and hardwood floors"),
    image("main", "05-photo-05.jpg", "Bedroom with wood doors and a mounted television"),
    image("main", "06-photo-06.jpg", "Dining room with a wood-plank ceiling and brick wall"),
    image("main", "07-photo-07.jpg", "Aerial view of the home and wooded lot"),
    image("main", "08-photo-08.jpg", "Overhead aerial view of the property among the trees"),
  ],
};
