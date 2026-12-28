import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/950-molly-ct-rydal";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/950-molly-ct-rydal/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/950-molly-ct-rydal.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "950-molly-ct-rydal",
  title: "950 Molly Ct, Rydal",
  description:
    "Real estate photography of 950 Molly Ct, a home with a deck overlooking a green lawn in Rydal, PA, listed by Kathy Dirksen and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-09",
      source: { system: "hdphotohub", siteId: 613247 },
    },
  ],

  address: "950 Molly Ct, Rydal, PA",
  locality: "Rydal, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kathy Dirksen",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 950 Molly Ct in June 2022.",
    "The photos show a deck facing the lawn, French doors to a library with built-in shelving, a living room with a fireplace, a sitting room with a piano, a calm bedroom, a dressing room and a lower-level gym.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Deck with seating facing a green lawn"),
    image("main", "02-photo-02.jpg", "Deck dining area with white railings"),
    image("main", "03-photo-03.jpg", "French doors opening to a room with built-in shelves"),
    image("main", "04-photo-04.jpg", "Living room with a fireplace and leather sofa"),
    image("main", "05-photo-05.jpg", "Sitting room with a cream sofa and piano"),
    image("main", "06-photo-06.jpg", "Bedroom with a wood bed and grey walls"),
    image("main", "07-photo-07.jpg", "Walk-in closet with shelving"),
    image("main", "08-photo-08.jpg", "Lower level with exercise equipment"),
  ],
};
