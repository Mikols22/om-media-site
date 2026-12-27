import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/137-lafayette-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/137-lafayette-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/137-lafayette-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "137-lafayette-st-doylestown",
  title: "137 Lafayette St, Doylestown",
  description:
    "Real estate photography of 137 Lafayette St, a home on a shaded lot near the heart of Doylestown, PA, listed by Amy Emery and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2022",
      date: "2022-08-26",
      source: { system: "hdphotohub", siteId: 744695 },
    },
  ],

  address: "137 Lafayette St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Amy Emery",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 137 Lafayette St in August 2022.",
    "The photos show a home set among mature trees with a split-rail fence, a wood kitchen, a vaulted room with a wood stove and an aerial view over the town.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Split-rail fence along a tree-shaded lot"),
    image("main", "02-photo-02.jpg", "Home and driveway among mature trees"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and track lighting"),
    image("main", "04-photo-04.jpg", "Vaulted room with a wood stove"),
    image("main", "05-photo-05.jpg", "Bright room with windows and carpet"),
    image("main", "06-photo-06.jpg", "Rear of the home and shaded yard"),
    image("main", "07-photo-07.jpg", "Aerial view over the town of Doylestown"),
    image("main", "08-photo-08.jpg", "Path leading to the home beneath trees"),
  ],
};
