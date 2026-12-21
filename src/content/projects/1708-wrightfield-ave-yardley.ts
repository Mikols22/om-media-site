import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1708-wrightfield-ave-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1708-wrightfield-ave-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1708-wrightfield-ave-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1708-wrightfield-ave-yardley",
  title: "1708 Wrightfield Ave, Yardley",
  description:
    "Real estate photography of 1708 Wrightfield Ave, a white colonial with a sunroom, fireplace and a red Japanese maple in Yardley, PA, listed by Caitlin Deppeler and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-27",
      source: { system: "hdphotohub", siteId: 2236704 },
    },
  ],

  address: "1708 Wrightfield Ave, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caitlin Deppeler",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1708 Wrightfield Ave in Yardley in May 2025.",
    "The photos show a white colonial behind a striking red maple, a living room with a dark fireplace surround, a sunroom with exposed brick, cozy bedrooms and a broad green backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial with a red Japanese maple and green lawn"),
    image("main", "02-photo-02.jpg", "Living room with a black fireplace surround and wood floors"),
    image("main", "03-photo-03.jpg", "Sunroom with an exposed brick wall and windows to the garden"),
    image("main", "04-photo-04.jpg", "Family room with a guitar, pendant light and colourful blanket"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan and patterned rug"),
    image("main", "06-photo-06.jpg", "Bedroom with a window seat and wood furniture"),
    image("main", "07-photo-07.jpg", "Rear of the home across a wide green lawn"),
    image("main", "08-photo-08.jpg", "Side view of the home with the sunroom and red maple"),
  ],
};
