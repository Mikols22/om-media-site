import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-sprucefield-ct-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-sprucefield-ct-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-sprucefield-ct-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7-sprucefield-ct-new-hope",
  title: "7 Sprucefield Ct, New Hope",
  description:
    "7 Sprucefield Ct in New Hope — listing photography for Gina Spaziano, April 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-14",
      source: { system: "hdphotohub", siteId: 246241 },
    },
  ],

  address: "7 Sprucefield Ct, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Gina Spaziano's listing in April 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "7 Sprucefield Ct, New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "7 Sprucefield Ct, New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "7 Sprucefield Ct, New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "7 Sprucefield Ct, New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "7 Sprucefield Ct, New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "7 Sprucefield Ct, New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "7 Sprucefield Ct, New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "7 Sprucefield Ct, New Hope — photo 8"),
  ],
};
