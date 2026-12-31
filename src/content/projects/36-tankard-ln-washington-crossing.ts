import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/36-tankard-ln-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/36-tankard-ln-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/36-tankard-ln-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "36-tankard-ln-washington-crossing",
  title: "36 Tankard Ln, Washington Crossing",
  description:
    "Real estate photography of 36 Tankard Ln, a home with a finished lower-level bar and family room in Washington Crossing, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-09",
      source: { system: "hdphotohub", siteId: 364127 },
    },
  ],

  address: "36 Tankard Ln, Washington Crossing, PA",
  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Washington Crossing listing in September 2021. The photos show a dining room with a chandelier, a cosy bedroom and a finished lower level with a wood-ceilinged bar and family room, plus a deck over the back lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Dining room with a round table, chandelier and dark wood floors"),
    image("main", "02-photo-02.jpg", "Bathroom with white wainscoting, a vanity and shower"),
    image("main", "03-photo-03.jpg", "Bedroom with a ceiling fan, blue bedding and wall-mounted TV"),
    image("main", "04-photo-04.jpg", "Upstairs hallway with a dark wood stair railing and pendant light"),
    image("main", "05-photo-05.jpg", "Lower-level family room with leather sofas and a wall-mounted TV"),
    image("main", "06-photo-06.jpg", "Basement bar with a wood-plank ceiling, bar stools and lounge area"),
    image("main", "07-photo-07.jpg", "Rear of the home with twin chimneys, a deck and back lawn"),
  ],
};
