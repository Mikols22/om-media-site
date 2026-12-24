import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5645-ridgeview-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5645-ridgeview-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5645-ridgeview-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5645-ridgeview-dr-doylestown",
  title: "5645 Ridgeview Dr, Doylestown",
  description:
    "Real estate photography of 5645 Ridgeview Dr, a stone farmhouse with a blue roof, a white kitchen and countryside views in Doylestown, PA, listed by Ali Jankowski and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-21",
      source: { system: "hdphotohub", siteId: 1123409 },
    },
  ],

  address: "5645 Ridgeview Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 5645 Ridgeview Dr in September 2023.",
    "The photos show a stone farmhouse with a blue standing-seam roof, a living room with a ceiling fan, a white kitchen, bright rooms and aerial views of the home among trees and open land.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Farmhouse with a blue roof behind a green lawn"),
    image("main", "02-photo-02.jpg", "Living room with sofas and a ceiling fan"),
    image("main", "03-photo-03.jpg", "White kitchen with a farmhouse sink and window"),
    image("main", "04-photo-04.jpg", "Bright room with hardwood floors"),
    image("main", "05-photo-05.jpg", "Bathroom with white fixtures"),
    image("main", "06-photo-06.jpg", "Stone farmhouse with a blue roof and green lawn"),
    image("main", "07-photo-07.jpg", "Aerial view of the home among trees and fields"),
    image("main", "08-photo-08.jpg", "Aerial view of the farmhouse and driveway"),
  ],
};
