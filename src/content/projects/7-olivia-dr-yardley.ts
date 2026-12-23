import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-olivia-dr-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-olivia-dr-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-olivia-dr-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7-olivia-dr-yardley",
  title: "7 Olivia Dr, Yardley",
  description:
    "Real estate photography of 7 Olivia Dr, a colonial with a fireplace, home library and rear deck in Yardley, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-18",
      source: { system: "hdphotohub", siteId: 1363664 },
    },
  ],

  address: "7 Olivia Dr, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 7 Olivia Dr in March 2024.",
    "The photos show a white colonial on a corner lawn, a living room with a fireplace, a white kitchen, a family room, an office with tall bookshelves, a garage and a rear deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial with a garage and corner lawn"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace and bright windows"),
    image("main", "03-photo-03.jpg", "White kitchen with a granite counter"),
    image("main", "04-photo-04.jpg", "Family room with a television and sofa"),
    image("main", "05-photo-05.jpg", "Home office with tall bookshelves"),
    image("main", "06-photo-06.jpg", "Two-car garage interior"),
    image("main", "07-photo-07.jpg", "Aerial view of the home and street"),
    image("main", "08-photo-08.jpg", "Rear deck overlooking the backyard"),
  ],
};
