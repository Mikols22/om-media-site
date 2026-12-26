import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-colmar-april-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-colmar-april-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-colmar-april-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-colmar-april-2023",
  title: "A Classic Colonial with a Covered Patio — Colmar",
  description:
    "Real estate photography of a two-storey home in Colmar, PA, with a beamed family room, a stone fireplace and a covered back patio, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-26",
      source: { system: "hdphotohub", siteId: 940969 },
    },
  ],

  locality: "Colmar, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Colmar home in April 2023.",
    "The photos show a leafy front yard, a beamed family room with a brick fireplace, a sunny dining area and a covered patio overlooking the garden.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey home with a two-car garage and willow tree in Colmar"),
    image("main", "02-photo-02.jpg", "Aerial view of the home and its green lot"),
    image("main", "03-photo-03.jpg", "Kitchen and dining area with wood cabinets"),
    image("main", "04-photo-04.jpg", "Dining area with a chandelier and window"),
    image("main", "05-photo-05.jpg", "Family room with exposed beams, leather sofas and a brick fireplace"),
    image("main", "06-photo-06.jpg", "Bathroom with a blue vanity and window"),
    image("main", "07-photo-07.jpg", "Covered back patio with a wood ceiling and seating"),
    image("main", "08-photo-08.jpg", "Back yard with a lawn, shed and trees"),
  ],
};
