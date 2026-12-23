import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/269-wendover-dr-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/269-wendover-dr-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/269-wendover-dr-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "269-wendover-dr-princeton",
  title: "269 Wendover Dr, Princeton",
  description:
    "Real estate photography of 269 Wendover Dr, a mid-century home with wood ceilings beside a creek in Princeton, NJ, listed by Yael Zakut and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-20",
      source: { system: "hdphotohub", siteId: 1289306 },
    },
  ],

  address: "269 Wendover Dr, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 269 Wendover Dr in February 2024.",
    "The photos show a contemporary home on a wooded lot, warm wood ceilings and window walls, a kitchen with natural wood cabinets, a hallway with built-ins, a room with a large map mural and a creek running through the property.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Contemporary home on a wooded lot"),
    image("main", "02-photo-02.jpg", "Home with deep eaves among the trees"),
    image("main", "03-photo-03.jpg", "Room with a wood ceiling and a wall of windows"),
    image("main", "04-photo-04.jpg", "Kitchen with natural wood cabinets"),
    image("main", "05-photo-05.jpg", "Hallway with wood beams and built-ins"),
    image("main", "06-photo-06.jpg", "Room with a large map mural"),
    image("main", "07-photo-07.jpg", "Sitting area with a wood ceiling and windows"),
    image("main", "08-photo-08.jpg", "Creek winding through the woods"),
  ],
};
