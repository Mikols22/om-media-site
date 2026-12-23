import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/525-s-13th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/525-s-13th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/525-s-13th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "525-s-13th-st-philadelphia",
  title: "525 S 13th St, Philadelphia",
  description:
    "Real estate photography of 525 S 13th St, a brick townhome with a shared courtyard in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-11",
      source: { system: "hdphotohub", siteId: 1348017 },
    },
  ],

  address: "525 S 13th St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 525 S 13th St in March 2024.",
    "The photos show a brick townhome on a city corner, a living room with leather sofas, a bath with a navy vanity, a sunny bedroom and a shared courtyard and parking area behind the building.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick townhomes on a city corner"),
    image("main", "02-photo-02.jpg", "Living room with leather sofas and a ceiling fan"),
    image("main", "03-photo-03.jpg", "Living room with a large television and patterned rug"),
    image("main", "04-photo-04.jpg", "Bathroom with a navy vanity"),
    image("main", "05-photo-05.jpg", "Bedroom with a window and wood floors"),
    image("main", "06-photo-06.jpg", "Shared courtyard behind the building"),
    image("main", "07-photo-07.jpg", "Parking area beside brick townhomes"),
    image("main", "08-photo-08.jpg", "Entrance gate beside a brick wall"),
  ],
};
