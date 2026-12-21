import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/34-elfman-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/34-elfman-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/34-elfman-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "34-elfman-dr-doylestown",
  title: "34 Elfman Dr, Doylestown",
  description:
    "Real estate photography of 34 Elfman Dr, a home with a butcher-block island kitchen, bright rooms and a detached garage in Doylestown, PA, listed by Amy Emery and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-07",
      source: { system: "hdphotohub", siteId: 2096302 },
    },
  ],

  address: "34 Elfman Dr, Doylestown, PA",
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
    "OM Media photographed 34 Elfman Dr in Doylestown in April 2025.",
    "The photos show a mudroom with built-in storage, a patterned powder room, a white kitchen with a butcher-block island, bright carpeted rooms with fresh paint and a detached garage on the lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Mudroom with built-in white cabinets and a garden door"),
    image("main", "02-photo-02.jpg", "Powder room with geometric wallpaper"),
    image("main", "03-photo-03.jpg", "White kitchen with a butcher-block island and chandelier"),
    image("main", "04-photo-04.jpg", "Dining room with a chandelier and carpet"),
    image("main", "05-photo-05.jpg", "Bright carpeted room with a window"),
    image("main", "06-photo-06.jpg", "Bathroom with a wood vanity and tub"),
    image("main", "07-photo-07.jpg", "Room with a ceiling fan and carpet"),
    image("main", "08-photo-08.jpg", "Detached garage on a green lawn"),
  ],
};
