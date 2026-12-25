import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/19-king-ave-marlton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/19-king-ave-marlton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/19-king-ave-marlton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "19-king-ave-marlton",
  title: "19 King Ave, Marlton",
  description:
    "Real estate photography of 19 King Ave, a ranch home with a sunroom, patio and detached garage in Marlton, NJ, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-30",
      source: { system: "hdphotohub", siteId: 987371 },
    },
  ],

  address: "19 King Ave, Marlton, NJ",
  locality: "Marlton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Marlton listing in May 2023.",
    "The photos show a ranch on a green lawn, a cosy living room, an open kitchen, a sunroom dining area wrapped in windows, a home office and a backyard patio by the garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home with front lawn and shrubs"),
    image("main", "02-photo-02.jpg", "Living room with sofas and ceiling fan"),
    image("main", "03-photo-03.jpg", "Kitchen with island and white cabinets"),
    image("main", "04-photo-04.jpg", "Sunroom dining area with wood table and windows"),
    image("main", "05-photo-05.jpg", "Bathroom with red accent wall"),
    image("main", "06-photo-06.jpg", "Home office with desk and window"),
    image("main", "07-photo-07.jpg", "Backyard patio with detached garage"),
    image("main", "08-photo-08.jpg", "Sunroom dining table and windows"),
  ],
};
