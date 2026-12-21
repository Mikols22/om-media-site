import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2-earles-ln-newtown-square";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2-earles-ln-newtown-square/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2-earles-ln-newtown-square.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2-earles-ln-newtown-square",
  title: "2 Earles Ln, Newtown Square",
  description:
    "Real estate photography of 2 Earles Ln, a white home set among flowering redbuds and woodland gardens in Newtown Square, PA, listed by Lavinia Smerconish and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-30",
      source: { system: "hdphotohub", siteId: 2168070 },
    },
  ],

  address: "2 Earles Ln, Newtown Square, PA",
  locality: "Newtown Square, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2 Earles Ln in Newtown Square in April 2025.",
    "The photos show a winding drive through spring blossoms, a white home with an arched entry and courtyard garden, and a covered patio with lounge seating overlooking the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Driveway curving through woodland gardens with flowering redbuds"),
    image("main", "02-photo-02.jpg", "Aerial view of the home among trees and spring blossoms"),
    image("main", "03-photo-03.jpg", "White home with pink redbuds and a stone path"),
    image("main", "04-photo-04.jpg", "White home beside a curving driveway and green lawn"),
    image("main", "05-photo-05.jpg", "Arched front entry with a courtyard garden and white fence"),
    image("main", "06-photo-06.jpg", "Side path along the house lined with shrubs"),
    image("main", "07-photo-07.jpg", "Covered patio with lounge seating and an umbrella beside the lawn"),
    image("main", "08-photo-08.jpg", "Wooded backyard lawn with spring foliage"),
  ],
};
