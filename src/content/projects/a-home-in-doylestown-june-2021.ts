import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-june-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-june-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-june-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-june-2021",
  title: "A Hilltop Home with a Screened Sunroom — Doylestown",
  description:
    "Photography of a Doylestown, PA home with a wraparound sunroom overlooking the trees, a library-style den and a wide back lawn, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-14",
      source: { system: "hdphotohub", siteId: 293256 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown home in June 2021.",
    "A deck with far-reaching views, a furnished sunroom wrapped in windows and a den lined with bookshelves stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home set on a rise above a broad green lawn"),
    image("main", "02-photo-02.jpg", "Deck dining table with views over the treetops"),
    image("main", "03-photo-03.jpg", "Bathroom with a glass shower and framed mirror"),
    image("main", "04-photo-04.jpg", "Sunroom wrapped in windows with a patterned rug and seating"),
    image("main", "05-photo-05.jpg", "Sunroom seating area surrounded by greenery"),
    image("main", "06-photo-06.jpg", "Den with tall bookshelves and a wreath on the window"),
    image("main", "07-photo-07.jpg", "Rear of the grey home with a large gable window"),
    image("main", "08-photo-08.jpg", "Back lawn with a picnic table under tall trees"),
  ],
};
