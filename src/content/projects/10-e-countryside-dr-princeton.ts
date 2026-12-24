import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/10-e-countryside-dr-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/10-e-countryside-dr-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/10-e-countryside-dr-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "10-e-countryside-dr-princeton",
  title: "10 E Countryside Dr, Princeton",
  description:
    "Real estate photography of 10 E Countryside Dr, a home with a fireplace living room and a wooded rear deck in Princeton, NJ, listed by Yael Zakut and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-03",
      source: { system: "hdphotohub", siteId: 1161656 },
    },
  ],

  address: "10 E Countryside Dr, Princeton, NJ",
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
    "OM Media photographed 10 E Countryside Dr in October 2023.",
    "The photos show the home among mature trees, a living room with a fireplace and garden views, a bright open room, a finished lower level and a deck overlooking the woods.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home and garage set among trees"),
    image("main", "02-photo-02.jpg", "Wooded path beside the property"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace and sliding doors to the garden"),
    image("main", "04-photo-04.jpg", "Bright room with a television and large windows"),
    image("main", "05-photo-05.jpg", "Bathroom with a tub and white tile"),
    image("main", "06-photo-06.jpg", "Finished lower level with carpet"),
    image("main", "07-photo-07.jpg", "Deck with a table overlooking the woods"),
    image("main", "08-photo-08.jpg", "Powder room with a pedestal sink"),
  ],
};
