import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/14-spruce-dr-holland";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/14-spruce-dr-holland/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/14-spruce-dr-holland.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "14-spruce-dr-holland",
  title: "14 Spruce Dr, Holland",
  description:
    "Real estate photography of 14 Spruce Dr, a brick-front colonial with a two-storey foyer, elegant formal rooms and a rear deck in Holland, PA, listed by Gina Spaziano. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-27",
      source: { system: "hdphotohub", siteId: 197538 },
    },
  ],

  address: "14 Spruce Dr, Holland, PA",
  locality: "Holland, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 14 Spruce Dr for Gina Spaziano in January 2021.",
    "The photos show a soaring foyer with a curved staircase, a fireplace family room, a traditional living room and a deck overlooking the lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front colonial at the end of a long driveway"),
    image("main", "02-photo-02.jpg", "Two-storey foyer with a staircase and round table"),
    image("main", "03-photo-03.jpg", "Family room with a fireplace and leather seating"),
    image("main", "04-photo-04.jpg", "Living room with traditional furniture and draped windows"),
    image("main", "05-photo-05.jpg", "Bedroom with a carved wood bed and matching dresser"),
    image("main", "06-photo-06.jpg", "Bedroom with a wood bed and red bench"),
    image("main", "07-photo-07.jpg", "Rear deck with black railings overlooking the yard"),
    image("main", "08-photo-08.jpg", "Home seen across the back lawn"),
  ],
};
