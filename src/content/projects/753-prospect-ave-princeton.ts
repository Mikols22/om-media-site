import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/753-prospect-ave-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/753-prospect-ave-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/753-prospect-ave-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "753-prospect-ave-princeton",
  title: "753 Prospect Ave, Princeton",
  description:
    "Real estate photography of 753 Prospect Ave, a brick colonial with water views in Princeton, NJ, listed by Yael Zakut and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-18",
      source: { system: "hdphotohub", siteId: 1349253 },
    },
  ],

  address: "753 Prospect Ave, Princeton, NJ",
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
    "OM Media photographed 753 Prospect Ave in March 2024.",
    "The photos show a brick colonial with black shutters, a living room with a fireplace and water views, a bright sitting area, a refreshed bath, a roomy garage and a lawn running down to the water's edge.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial with black shutters and a front lawn"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace and water views"),
    image("main", "03-photo-03.jpg", "Sitting area with soft chairs and windows"),
    image("main", "04-photo-04.jpg", "Bathroom with a tub and curved shower rod"),
    image("main", "05-photo-05.jpg", "Vanity with a dark cabinet and wide mirror"),
    image("main", "06-photo-06.jpg", "Spacious garage with storage"),
    image("main", "07-photo-07.jpg", "Lawn sloping down to the water"),
    image("main", "08-photo-08.jpg", "Tranquil water view lined with trees"),
  ],
};
