import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-abington-january-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-abington-january-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-abington-january-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-abington-january-2024",
  title: "A Bright, Updated Cape — Abington",
  description:
    "Real estate photography of a bright, updated Cape Cod-style home with a modern kitchen in Abington, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2024",
      date: "2024-01-17",
      source: { system: "hdphotohub", siteId: 1270236 },
    },
  ],

  locality: "Abington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Abington home in January 2024.",
    "The photos show a home with dormers and a snowy lawn, an open dining room, a white kitchen with a navy island and stainless appliances, a cozy bedroom with blue curtains, a finished upper level and a fenced yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with dormers and a light dusting of snow"),
    image("main", "02-photo-02.jpg", "Dining room with a wood table and open living space"),
    image("main", "03-photo-03.jpg", "Kitchen with a navy island and round dining table"),
    image("main", "04-photo-04.jpg", "White kitchen with stainless appliances"),
    image("main", "05-photo-05.jpg", "Bedroom with blue curtains and a window seat"),
    image("main", "06-photo-06.jpg", "Upper-level room with a stair rail and wood floors"),
    image("main", "07-photo-07.jpg", "Home on a corner with a white picket fence"),
    image("main", "08-photo-08.jpg", "Side yard with a white fence and shrubs"),
  ],
};
