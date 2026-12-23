import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/56-umbrell-dr-norristown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/56-umbrell-dr-norristown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/56-umbrell-dr-norristown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "56-umbrell-dr-norristown",
  title: "56 Umbrell Dr, Norristown",
  description:
    "Real estate photography of 56 Umbrell Dr, a two-story home with an open kitchen, loft and large deck in Norristown, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-21",
      source: { system: "hdphotohub", siteId: 1486835 },
    },
  ],

  address: "56 Umbrell Dr, Norristown, PA",
  locality: "Norristown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 56 Umbrell Dr in May 2024.",
    "The photos show a home with a two-car garage, an open kitchen and dining area with a staircase, a deck overlooking green lawns, a sunny loft and a calm blue-accented bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story home with a two-car garage and green lawn"),
    image("main", "02-photo-02.jpg", "Open dining area and kitchen with a staircase and dark wood floors"),
    image("main", "03-photo-03.jpg", "Deck with patio seating overlooking the neighborhood"),
    image("main", "04-photo-04.jpg", "Kitchen with a white island and a breakfast area by the windows"),
    image("main", "05-photo-05.jpg", "Loft sitting area with a railing overlooking the floor below"),
    image("main", "06-photo-06.jpg", "Bedroom with a blue throw and a large window"),
    image("main", "07-photo-07.jpg", "Bathroom with a glass shower and granite vanity"),
    image("main", "08-photo-08.jpg", "Side view of the home across a wide lawn"),
  ],
};
