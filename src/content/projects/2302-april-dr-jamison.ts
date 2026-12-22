import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2302-april-dr-jamison";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2302-april-dr-jamison/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2302-april-dr-jamison.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2302-april-dr-jamison",
  title: "2302 April Dr, Jamison",
  description:
    "Real estate photography of 2302 April Dr, a stone-front colonial on a wooded lot with a patio and fire pit in Jamison, PA, listed by Lisa Povlow and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-05",
      source: { system: "hdphotohub", siteId: 1755455 },
    },
  ],

  address: "2302 April Dr, Jamison, PA",
  locality: "Jamison, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2302 April Dr in October 2024.",
    "The photos show a stone-front colonial surrounded by autumn woods, a patio with seating, a two-story foyer with a curved staircase, a sunlit breakfast room, a soaking-tub bath and a spacious basement.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-front colonial home on a green lawn"),
    image("main", "02-photo-02.jpg", "Aerial view of the home among autumn trees"),
    image("main", "03-photo-03.jpg", "Backyard patio with outdoor seating and lawn"),
    image("main", "04-photo-04.jpg", "Two-story foyer with a staircase and chandelier"),
    image("main", "05-photo-05.jpg", "Breakfast room with a table and walls of windows"),
    image("main", "06-photo-06.jpg", "Upstairs landing with a curved railing"),
    image("main", "07-photo-07.jpg", "Bathroom with a soaking tub and wood vanity"),
    image("main", "08-photo-08.jpg", "Unfinished basement with open space and storage"),
  ],
};
