import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/15-auburn-rd-woodstown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/15-auburn-rd-woodstown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/15-auburn-rd-woodstown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "15-auburn-rd-woodstown",
  title: "15 Auburn Rd, Woodstown",
  description:
    "Real estate photography of 15 Auburn Rd, a colonial with a red front door and fenced yard in Woodstown, NJ, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-15",
      source: { system: "hdphotohub", siteId: 1663202 },
    },
  ],

  address: "15 Auburn Rd, Woodstown, NJ",
  locality: "Woodstown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 15 Auburn Rd in August 2024.",
    "The photos show a colonial with a red door and porch columns, wood-floored living spaces, a kitchen with stainless appliances and a breakfast bar, refreshed baths and a fenced backyard with a shed.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a red front door and columned porch"),
    image("main", "02-photo-02.jpg", "Living room with wood floors and gray and white walls"),
    image("main", "03-photo-03.jpg", "Kitchen with stainless appliances and a breakfast bar"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets, an island and pale blue walls"),
    image("main", "05-photo-05.jpg", "Bathroom with a white vanity and shower"),
    image("main", "06-photo-06.jpg", "Powder room with a red wall and wood vanity"),
    image("main", "07-photo-07.jpg", "Fenced backyard with a shed and lawn"),
    image("main", "08-photo-08.jpg", "Backyard lawn bordered by trees and a fence"),
  ],
};
