import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/105-grand-vw-ave-hopewell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/105-grand-vw-ave-hopewell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/105-grand-vw-ave-hopewell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "105-grand-vw-ave-hopewell",
  title: "105 Grand Vw Ave, Hopewell",
  description:
    "Real estate photography of 105 Grand Vw Ave, a white Cape Cod home with flowering trees and a paver patio in Hopewell, NJ, listed by Yael Zakut and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-17",
      source: { system: "hdphotohub", siteId: 933457 },
    },
  ],

  address: "105 Grand Vw Ave, Hopewell, NJ",
  locality: "Hopewell, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 105 Grand Vw Ave in April 2023.",
    "The listing shows a white home framed by redbud and maple trees on a broad lawn, a circular paver patio, warm hardwood living spaces and a bright enclosed porch.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White home with blooming redbud trees on a broad lawn in Hopewell"),
    image("main", "02-photo-02.jpg", "Front lawn and flowering trees before the home"),
    image("main", "03-photo-03.jpg", "Home and yard framed by a red Japanese maple"),
    image("main", "04-photo-04.jpg", "Circular paver patio with a dining set beside the house"),
    image("main", "05-photo-05.jpg", "Living room with hardwood floors and a ceiling fan"),
    image("main", "06-photo-06.jpg", "Bedroom with lavender walls and a patterned rug"),
    image("main", "07-photo-07.jpg", "Foyer with a red rug, wood cabinet and staircase"),
    image("main", "08-photo-08.jpg", "Bright enclosed porch with windows on three sides"),
  ],
};
