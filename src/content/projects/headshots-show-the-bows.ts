import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/headshots-show-the-bows";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/headshots-show-the-bows/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/headshots-show-the-bows.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "headshots-show-the-bows",
  title: "Headshots — Show The Bows",
  description:
    "Headshot photography for the founders of Show The Bows in Doylestown, PA, photographed together and individually by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-24",
      source: { system: "hdphotohub", siteId: 1728194 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["headshots"],
  services: ["Headshots", "Portrait photography"],

  credits: [
    {
      name: "Show The Bows",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed the Show The Bows founders in September 2024.",
    "The set includes a bright joint portrait and individual headshots against a clean white wall with flowering branches.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two founders posing together smiling against a white wall with flowers"),
    image("main", "02-photo-02.jpg", "Smiling headshot in a black top beside purple flowers"),
    image("main", "03-photo-03.jpg", "Headshot in a black top against a white wall with flowers"),
    image("main", "04-photo-04.jpg", "Smiling headshot in a white blouse beside purple flowers"),
  ],
};
