import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-warrington-june-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-warrington-june-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-warrington-june-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-warrington-june-2021",
  title: "A Brick-Front Colonial with a Home Gym — Warrington",
  description:
    "Photography of a brick-front two-story colonial with a wood kitchen, family room and home gym in Warrington, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-15",
      source: { system: "hdphotohub", siteId: 295051 },
    },
  ],

  locality: "Warrington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Warrington colonial in June 2021.",
    "A red front door framed by hydrangeas, a warm wood kitchen with an island and a family room with a ceiling fan stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick front entry with a red door and blooming hydrangeas"),
    image("main", "02-photo-02.jpg", "Two-story colonial with a two-car garage and long driveway"),
    image("main", "03-photo-03.jpg", "Living room with cream sofas and a large window"),
    image("main", "04-photo-04.jpg", "Kitchen with honey wood cabinets, an island and stainless appliances"),
    image("main", "05-photo-05.jpg", "Family room with a leather sofa, ceiling fan and view to the kitchen"),
    image("main", "06-photo-06.jpg", "Home gym with an exercise bike and wood-panelled wall"),
    image("main", "07-photo-07.jpg", "Built-in wood shelving and desk in a small office nook"),
    image("main", "08-photo-08.jpg", "Bedroom with a white bed and navy carpet"),
  ],
};
