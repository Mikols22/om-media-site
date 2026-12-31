import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/357-avis-mill-rd-pilesgrove";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/357-avis-mill-rd-pilesgrove/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/357-avis-mill-rd-pilesgrove.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "357-avis-mill-rd-pilesgrove",
  title: "357 Avis Mill Rd, Pilesgrove",
  description:
    "Real estate photography of 357 Avis Mill Rd, a home with a wood stove, bright living spaces and a garden cottage in Pilesgrove, NJ, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-19",
      source: { system: "hdphotohub", siteId: 321079 },
    },
  ],

  address: "357 Avis Mill Rd, Pilesgrove, NJ",
  locality: "Pilesgrove, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Pilesgrove listing in July 2021. The photos show sunny living rooms with hardwood floors, a cast-iron wood stove, a dining room with a chandelier and a charming blue cottage on the lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a blue sofa, ceiling fan and built-in shelves"),
    image("main", "02-photo-02.jpg", "Blue garden cottage among evergreens on the lawn"),
    image("main", "03-photo-03.jpg", "Sunroom with a daybed and wide windows"),
    image("main", "04-photo-04.jpg", "Living room with hardwood floors, a wood stove and blue accent wall"),
    image("main", "05-photo-05.jpg", "Kitchen island with stools and a pass-through window"),
    image("main", "06-photo-06.jpg", "Home with an attached two-car garage and long driveway"),
    image("main", "07-photo-07.jpg", "Cast-iron wood stove against a dark blue wall"),
    image("main", "08-photo-08.jpg", "Dining room with a wood table and chandelier"),
  ],
};
