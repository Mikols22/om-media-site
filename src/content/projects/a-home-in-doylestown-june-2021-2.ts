import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-june-2021-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-june-2021-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-june-2021-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-june-2021-2",
  title: "A Porch-Front Colonial in Town — Doylestown",
  description:
    "Photography of a Doylestown, PA colonial with a covered front porch, spacious family room and bright living room, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-07",
      source: { system: "hdphotohub", siteId: 285496 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown home in June 2021.",
    "A classic facade with a deep front porch, a wicker-furnished porch nook, a family room with a ceiling fan and a living room with a white staircase stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial with a covered front porch on a tree-lined street"),
    image("main", "02-photo-02.jpg", "Front porch with wicker seating beside red shutters"),
    image("main", "03-photo-03.jpg", "Hallway with hardwood floors and arched doorway"),
    image("main", "04-photo-04.jpg", "Family room with a ceiling fan and neutral sofas"),
    image("main", "05-photo-05.jpg", "Bedroom with a dark bedspread and plaid curtains"),
    image("main", "06-photo-06.jpg", "Staircase with a dark railing and light walls"),
    image("main", "07-photo-07.jpg", "Side of the home with a driveway and garden steps"),
    image("main", "08-photo-08.jpg", "Living room with a white sofa, wood chest and white staircase"),
  ],
};
