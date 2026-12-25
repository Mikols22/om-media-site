import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-sellersville-june-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-sellersville-june-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-sellersville-june-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-sellersville-june-2023",
  title: "A Charming Ranch with a Backyard Tiki Bar — Sellersville",
  description:
    "Photography of a charming ranch home with a covered porch, backyard tiki bar and fenced patio lounge in Sellersville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-10",
      source: { system: "hdphotohub", siteId: 1011955 },
    },
  ],

  locality: "Sellersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Sellersville home in June 2023.",
    "The photos show a neat ranch on a wooded lot, a covered porch, and a backyard made for entertaining with a wooden tiki bar, umbrella-shaded deck and a fire-pit seating circle inside a white privacy fence.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home on a wooded lot with driveway"),
    image("main", "02-photo-02.jpg", "Covered front porch with rockers and lighthouse decor"),
    image("main", "03-photo-03.jpg", "Backyard deck with umbrella and wooden tiki bar"),
    image("main", "04-photo-04.jpg", "Fire-pit seating circle on the lawn"),
    image("main", "05-photo-05.jpg", "Fenced backyard with tiki bar and chairs"),
    image("main", "06-photo-06.jpg", "Rear of the ranch home and backyard"),
    image("main", "07-photo-07.jpg", "Tiki bar and patio lounge"),
    image("main", "08-photo-08.jpg", "Deck lounge with sofas and bar"),
  ],
};
