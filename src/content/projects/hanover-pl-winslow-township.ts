import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/hanover-pl-winslow-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/hanover-pl-winslow-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/hanover-pl-winslow-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "hanover-pl-winslow-township",
  title: "Hanover Pl, Winslow Township",
  description:
    "Real estate photography of a colonial on Hanover Pl with a white kitchen and large rear deck in Winslow Township, NJ, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-21",
      source: { system: "hdphotohub", siteId: 768457 },
    },
  ],

  address: "Hanover Pl, Winslow Township, NJ",
  locality: "Winslow Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Hanover Pl home in October 2022.",
    "The photos show a two-story colonial on a wide lawn, a living room with an orange accent wall, a white kitchen, a dining room and a large wooden deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story colonial on a wide lawn"),
    image("main", "02-photo-02.jpg", "Living room with an orange accent wall and patterned rug"),
    image("main", "03-photo-03.jpg", "White kitchen with stainless appliances"),
    image("main", "04-photo-04.jpg", "Dining room with a dark table and window"),
    image("main", "05-photo-05.jpg", "Bedroom with a dark wood dresser"),
    image("main", "06-photo-06.jpg", "Bedroom with mint-green walls"),
    image("main", "07-photo-07.jpg", "Large wooden deck with seating"),
    image("main", "08-photo-08.jpg", "Colonial with a driveway among trees"),
  ],
};
