import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-mendham-july-2021-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-mendham-july-2021-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-mendham-july-2021-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-mendham-july-2021-2",
  title: "A Classic Colonial With a Garden Deck — Mendham",
  description:
    "Real estate photography of a colonial with a wood kitchen, primary suite and a deck overlooking wooded gardens in Mendham, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-08",
      source: { system: "hdphotohub", siteId: 308364 },
    },
  ],

  locality: "Mendham, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Mendham home in July 2021. The photos show a colonial behind a stone path, a kitchen with a breakfast nook, a comfortable primary bedroom and a deck looking into the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial with a stone path and green lawn"),
    image("main", "02-photo-02.jpg", "Wooded garden behind the house"),
    image("main", "03-photo-03.jpg", "Kitchen breakfast nook with a pendant light"),
    image("main", "04-photo-04.jpg", "Primary bedroom with a wood bed and armchair"),
    image("main", "05-photo-05.jpg", "Deck and stairs overlooking the woods"),
    image("main", "06-photo-06.jpg", "Bathroom with a tub and blue countertop"),
    image("main", "07-photo-07.jpg", "Kitchen with wood cabinets and stainless appliances"),
    image("main", "08-photo-08.jpg", "Bedroom with white bedding and a window"),
  ],
};
