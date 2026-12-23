import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/211-shivers-run-ct-mullica-hill";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/211-shivers-run-ct-mullica-hill/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/211-shivers-run-ct-mullica-hill.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "211-shivers-run-ct-mullica-hill",
  title: "211 Shivers Run Ct, Mullica Hill",
  description:
    "Real estate photography of 211 Shivers Run Ct, a two-story colonial with a grand entry and three-car garage in Mullica Hill, NJ, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-22",
      source: { system: "hdphotohub", siteId: 1370682 },
    },
  ],

  address: "211 Shivers Run Ct, Mullica Hill, NJ",
  locality: "Mullica Hill, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 211 Shivers Run Ct in March 2024.",
    "The photos show a cream colonial with a two-story entry, a bright home office, an open upstairs hall with white railings, sunny bedrooms, a side-entry garage and the neighborhood's stone entrance sign.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cream colonial with a landscaped front lawn"),
    image("main", "02-photo-02.jpg", "Two-story entry with dark wood floors and tall windows"),
    image("main", "03-photo-03.jpg", "Home office with a desk and window"),
    image("main", "04-photo-04.jpg", "Upstairs hallway with white railings"),
    image("main", "05-photo-05.jpg", "Hallway leading to a bright room"),
    image("main", "06-photo-06.jpg", "Bright bedroom with two windows"),
    image("main", "07-photo-07.jpg", "Side of the home with a three-car garage"),
    image("main", "08-photo-08.jpg", "Stone community entrance sign with landscaping"),
  ],
};
