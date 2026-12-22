import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-september-2024-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-september-2024-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-september-2024-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-september-2024-2",
  title: "A Welcoming Home with Warm Wood Floors — Philadelphia",
  description:
    "Real estate photography of a Philadelphia home with an open living room, wood floors and an eat-in kitchen, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-20",
      source: { system: "hdphotohub", siteId: 1739361 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia home in September 2024.",
    "The photos show an open living and dining area with wood floors, light-filled bedrooms, a kitchen with wood cabinets and a gas range, a dining nook and a private rear yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a gray sofa, glass coffee table and wood floors"),
    image("main", "02-photo-02.jpg", "Open living space with a ceiling fan and wood floors"),
    image("main", "03-photo-03.jpg", "Bedroom with a ceiling fan and wood floors"),
    image("main", "04-photo-04.jpg", "Hallway with a stair railing and wall art"),
    image("main", "05-photo-05.jpg", "Unfinished basement with stone walls and utilities"),
    image("main", "06-photo-06.jpg", "Rear yard with a block wall and lattice fence"),
    image("main", "07-photo-07.jpg", "Kitchen with wood cabinets and a white gas range"),
    image("main", "08-photo-08.jpg", "Dining nook with a round table and four chairs"),
  ],
};
