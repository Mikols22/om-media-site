import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-stockton-june-2022-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-stockton-june-2022-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-stockton-june-2022-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-stockton-june-2022-2",
  title: "A Country Estate with a Resort Pool — Stockton",
  description:
    "Interior, exterior and aerial photography of a country home with a two-story great room and a pool terrace in Stockton, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-01",
      source: { system: "hdphotohub", siteId: 599027 },
    },
  ],

  locality: "Stockton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Stockton home in June 2022.",
    "The photos show the home among rolling hills, a curved staircase, a two-story living room with a stone fireplace, a bedroom with a fireplace, a covered patio and a freeform pool with a diving board.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home among trees and hills"),
    image("main", "02-photo-02.jpg", "Foyer with a curved staircase and dining room"),
    image("main", "03-photo-03.jpg", "Two-story living room with a stone fireplace"),
    image("main", "04-photo-04.jpg", "Wood staircase and balcony railing"),
    image("main", "05-photo-05.jpg", "Bedroom with a fireplace and ceiling fan"),
    image("main", "06-photo-06.jpg", "Bedroom with blue shelving and fireplace"),
    image("main", "07-photo-07.jpg", "Patio with an umbrella and outdoor seating"),
    image("main", "08-photo-08.jpg", "Freeform pool with a diving board"),
  ],
};
