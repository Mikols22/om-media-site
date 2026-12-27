import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2299-rosemont-terrace-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2299-rosemont-terrace-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2299-rosemont-terrace-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2299-rosemont-terrace-furlong",
  title: "2299 Rosemont Terrace, Furlong",
  description:
    "Real estate photography of 2299 Rosemont Terrace, a brick townhome with a deck, stone fireplace and community pool in Furlong, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-06",
      source: { system: "hdphotohub", siteId: 819763 },
    },
  ],

  address: "2299 Rosemont Terrace, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2299 Rosemont Terrace in January 2023.",
    "The photos show a red-brick townhome, a living room with a stone fireplace and vaulted ceiling, a sunny deck and a community pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-brick townhome with a white front door and garage"),
    image("main", "02-photo-02.jpg", "Living and dining area with dark furniture"),
    image("main", "03-photo-03.jpg", "Rear deck with railing overlooking trees"),
    image("main", "04-photo-04.jpg", "Bedroom with a ceiling fan and closet"),
    image("main", "05-photo-05.jpg", "Bedroom with a bed beneath a window"),
    image("main", "06-photo-06.jpg", "Glass door opening to a garden and lawn"),
    image("main", "07-photo-07.jpg", "Living room with a stone fireplace and vaulted ceiling"),
    image("main", "08-photo-08.jpg", "Community pool under blue sky"),
  ],
};
