import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shopping-centre-washington-township-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shopping-centre-washington-township-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shopping-centre-washington-township-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "shopping-centre-washington-township-larken",
  title: "A Thriving Shopping Centre — Washington Township",
  description:
    "Commercial and aerial photography of a ShopRite-anchored shopping centre in Washington Township, NJ, owned by Larken Associates and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-03",
      source: { system: "hdphotohub", siteId: 773312 },
    },
  ],

  locality: "Washington Township, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "OM Media photographed this Larken Associates shopping centre in November 2022.",
    "The photos show the storefronts and parking from the ground and the air, with the surrounding autumn countryside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of storefronts with a full parking lot"),
    image("main", "02-photo-02.jpg", "Aerial view of the shopping centre and parking"),
    image("main", "03-photo-03.jpg", "Aerial view of the centre set in rolling countryside"),
    image("main", "04-photo-04.jpg", "Aerial view of a building surrounded by evergreens and parking"),
    image("main", "05-photo-05.jpg", "Wide aerial view over the shopping corridor"),
    image("main", "06-photo-06.jpg", "ShopRite storefront with its signage"),
    image("main", "07-photo-07.jpg", "Two-story office building beside the parking lot"),
    image("main", "08-photo-08.jpg", "Building walkway and storefront glass"),
  ],
};
