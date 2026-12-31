import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/402-washington-crossing-pennington-rd-titusville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/402-washington-crossing-pennington-rd-titusville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/402-washington-crossing-pennington-rd-titusville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "402-washington-crossing-pennington-rd-titusville",
  title: "402 Washington Crossing Pennington Rd, Titusville",
  description:
    "Real estate photography of 402 Washington Crossing Pennington Rd, a brick ranch with a sunroom and pool in Titusville, NJ, listed by Gina Spaziano and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-20",
      source: { system: "hdphotohub", siteId: 324924 },
    },
  ],

  address: "402 Washington Crossing Pennington Rd, Titusville, NJ",
  locality: "Titusville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Titusville listing in July 2021. The photos show a brick ranch on a green lawn, a dining room with garden views, a cosy family room and an aerial of the in-ground pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick ranch home on a sloping green lawn"),
    image("main", "02-photo-02.jpg", "Entry with a chandelier and view to a brick fireplace"),
    image("main", "03-photo-03.jpg", "Dining room with a ceiling fan and bright windows"),
    image("main", "04-photo-04.jpg", "Bathroom with pink tile and a wood door"),
    image("main", "05-photo-05.jpg", "Family room with a recliner sofa and ceiling fan"),
    image("main", "06-photo-06.jpg", "Brick ranch with a sunroom and lawn"),
    image("main", "07-photo-07.jpg", "Side lawn with trees and a garden"),
    image("main", "08-photo-08.jpg", "Overhead aerial view of the home and pool"),
  ],
};
