import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4034-luke-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4034-luke-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4034-luke-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4034-luke-dr-doylestown",
  title: "4034 Luke Dr, Doylestown",
  description:
    "Real estate photography of 4034 Luke Dr, a colonial with an in-ground pool and covered pavilion in Doylestown, PA, listed by Jenna Busik and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-06",
      source: { system: "hdphotohub", siteId: 1634056 },
    },
  ],

  address: "4034 Luke Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jenna Busik",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4034 Luke Dr in August 2024.",
    "The photos show a colonial on a wide lawn, a dining room with a chandelier, a living room with a white sectional, a finished lower level with a bar, a custom closet, a covered outdoor pavilion and an in-ground pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a two-car garage and wide front lawn"),
    image("main", "02-photo-02.jpg", "Dining room with a wood table, chandelier and hutch"),
    image("main", "03-photo-03.jpg", "Living room with a white sectional and wood floors"),
    image("main", "04-photo-04.jpg", "Finished lower level with a wood bar and carpet"),
    image("main", "05-photo-05.jpg", "Bathroom with a round window and white vanity"),
    image("main", "06-photo-06.jpg", "Custom walk-in closet with white shelving"),
    image("main", "07-photo-07.jpg", "Covered pavilion with dining seating on a deck"),
    image("main", "08-photo-08.jpg", "In-ground pool with a patio behind the home"),
  ],
};
