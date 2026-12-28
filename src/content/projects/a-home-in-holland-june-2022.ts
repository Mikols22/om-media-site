import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-holland-june-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-holland-june-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-holland-june-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-holland-june-2022",
  title: "A Cosy Split-Level with a Brick Fireplace — Holland",
  description:
    "Interior and exterior photography of a home with a brick fireplace and a sloping backyard in Holland, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-07",
      source: { system: "hdphotohub", siteId: 608868 },
    },
  ],

  locality: "Holland, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Holland home in June 2022.",
    "The photos show the home among flowering trees, a living room with a grey sofa, a brick fireplace, a white kitchen, a laundry, a home office, a stone-wall accent and a green backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home and driveway among flowering trees"),
    image("main", "02-photo-02.jpg", "Living room with a grey sofa and patio door"),
    image("main", "03-photo-03.jpg", "Brick fireplace with a wood mantel"),
    image("main", "04-photo-04.jpg", "White kitchen with a window over the sink"),
    image("main", "05-photo-05.jpg", "Laundry room with a washer and dryer"),
    image("main", "06-photo-06.jpg", "Home office with desks and monitors"),
    image("main", "07-photo-07.jpg", "Stone accent wall with a lower-level stair"),
    image("main", "08-photo-08.jpg", "Rear of the home with a green lawn"),
  ],
};
