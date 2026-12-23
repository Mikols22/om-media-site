import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6948-ely-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6948-ely-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6948-ely-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6948-ely-rd-new-hope",
  title: "6948 Ely Rd, New Hope",
  description:
    "Real estate photography of 6948 Ely Rd, a white cottage with a stone fireplace and manicured gardens in New Hope, PA, listed by Laurie Madaus and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-11",
      source: { system: "hdphotohub", siteId: 1208188 },
    },
  ],

  address: "6948 Ely Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Laurie Madaus",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6948 Ely Rd in November 2023.",
    "The photos show a white cottage framed by fall foliage, a living room with a stone fireplace, rich wood floors, a cozy bedroom and boxwood gardens glowing at dusk.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White cottage surrounded by fall foliage"),
    image("main", "02-photo-02.jpg", "Living room with a stone fireplace and pendant lights"),
    image("main", "03-photo-03.jpg", "Floor register set into polished wood floors"),
    image("main", "04-photo-04.jpg", "Bedroom with wood floors"),
    image("main", "05-photo-05.jpg", "Cottage with boxwood gardens"),
    image("main", "06-photo-06.jpg", "Cottage on a lawn among autumn trees"),
    image("main", "07-photo-07.jpg", "Grounds and gardens in fall color"),
    image("main", "08-photo-08.jpg", "Cottage glowing at dusk among autumn trees"),
  ],
};
