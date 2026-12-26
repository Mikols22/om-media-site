import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/140-bethlehem-pike-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/140-bethlehem-pike-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/140-bethlehem-pike-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "140-bethlehem-pike-philadelphia",
  title: "140 Bethlehem Pike, Philadelphia",
  description:
    "Real estate photography of 140 Bethlehem Pike, a stone home with a greenhouse and mature gardens in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-24",
      source: { system: "hdphotohub", siteId: 941207 },
    },
  ],

  address: "140 Bethlehem Pike, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 140 Bethlehem Pike in April 2023.",
    "The listing shows a classic stone facade, a glass greenhouse in the garden, a beamed living room with garden views and a library landing lined with bookshelves.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone home with a gabled roof and detached garage in Philadelphia"),
    image("main", "02-photo-02.jpg", "Glass greenhouse among garden plants"),
    image("main", "03-photo-03.jpg", "Leafy yard with mature trees beside the stone home"),
    image("main", "04-photo-04.jpg", "Living room with a beamed ceiling, slate floor and garden windows"),
    image("main", "05-photo-05.jpg", "Laundry room with white cabinets and a washer"),
    image("main", "06-photo-06.jpg", "Stair landing lined with floor-to-ceiling bookshelves"),
    image("main", "07-photo-07.jpg", "Bathroom with a white vanity and arched doorway"),
    image("main", "08-photo-08.jpg", "Upstairs hallway with hardwood floors and white doors"),
  ],
};
