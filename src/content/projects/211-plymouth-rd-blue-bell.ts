import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/211-plymouth-rd-blue-bell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/211-plymouth-rd-blue-bell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/211-plymouth-rd-blue-bell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "211-plymouth-rd-blue-bell",
  title: "211 Plymouth Rd, Blue Bell",
  description:
    "Real estate photography of 211 Plymouth Rd, a home with open shelving, a family room and spa-style baths in Blue Bell, PA, listed by Ryan Cortez and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-22",
      source: { system: "hdphotohub", siteId: 1324008 },
    },
  ],

  address: "211 Plymouth Rd, Blue Bell, PA",
  locality: "Blue Bell, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 211 Plymouth Rd in February 2024.",
    "The photos show a white staircase, a living room with leather chairs, a family room with long floating shelves, a bath with a freestanding tub and refreshed baths with white tile and glass showers.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry with a white staircase and wood treads"),
    image("main", "02-photo-02.jpg", "Living room with leather chairs and a dark accent wall"),
    image("main", "03-photo-03.jpg", "Family room with long floating shelves"),
    image("main", "04-photo-04.jpg", "Living room with a sectional and large windows"),
    image("main", "05-photo-05.jpg", "Bathroom with a wood vanity and framed mirror"),
    image("main", "06-photo-06.jpg", "Bathroom with a freestanding tub and dark vanity"),
    image("main", "07-photo-07.jpg", "Bathroom with white subway tile and a shower curtain"),
    image("main", "08-photo-08.jpg", "Bathroom with a navy vanity and glass shower"),
  ],
};
