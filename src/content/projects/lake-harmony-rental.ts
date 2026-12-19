import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/lake-harmony-rental";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/lake-harmony-rental/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/lake-harmony-rental.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "lake-harmony-rental",
  title: "A Mountain Rental — Lake Harmony",
  description:
    "A ski-country rental at Lake Harmony in the Poconos, with drone views over the slopes.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-02",
      source: { system: "hdphotohub", siteId: 1951698 },
    },
  ],

  locality: "Lake Harmony, PA",

  industries: ["hospitality"],
  services: ["Hotel photography", "Interior photography"],

  credits: [
    {
      name: "Pocono Mountain Rentals",
      role: "Client",
    },
  ],

  intro: [
    "Shot in winter so the ski runs read from the air; inside, the rental's rooms are photographed for its booking listing.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Mountain Rental — Lake Harmony — photo 1"),
    image("main", "02-photo-02.jpg", "A Mountain Rental — Lake Harmony — photo 2"),
    image("main", "03-photo-03.jpg", "A Mountain Rental — Lake Harmony — photo 3"),
    image("main", "04-photo-04.jpg", "A Mountain Rental — Lake Harmony — photo 4"),
    image("main", "05-photo-05.jpg", "A Mountain Rental — Lake Harmony — photo 5"),
    image("main", "06-photo-06.jpg", "A Mountain Rental — Lake Harmony — photo 6"),
    image("main", "07-photo-07.jpg", "A Mountain Rental — Lake Harmony — photo 7"),
    image("main", "08-photo-08.jpg", "A Mountain Rental — Lake Harmony — photo 8"),
  ],
};
