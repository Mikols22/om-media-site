import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-abington-october-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-abington-october-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-abington-october-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-abington-october-2024",
  title: "A Bright Colonial with a Library Nook — Abington",
  description:
    "Real estate photography of a stone-and-brick colonial with a fireplace living room, built-in bookshelves and wooded grounds in Abington, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-08",
      source: { system: "hdphotohub", siteId: 1752409 },
    },
  ],

  locality: "Abington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Abington home in October 2024.",
    "The photos show a classic colonial in a leafy setting, a white living room with a fireplace, a dining room framed by built-in bookcases, a primary bedroom with emerald drapes, a media room and a stone patio among the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a driveway framed by tall trees"),
    image("main", "02-photo-02.jpg", "White living room with a fireplace, built-in shelves and a sofa"),
    image("main", "03-photo-03.jpg", "Dining area framed by built-in bookshelves and a bay window"),
    image("main", "04-photo-04.jpg", "Kitchen detail with a range and brass fixtures"),
    image("main", "05-photo-05.jpg", "Primary bedroom with emerald green drapes and a sitting area"),
    image("main", "06-photo-06.jpg", "Family room with a large wall-mounted screen and sectional"),
    image("main", "07-photo-07.jpg", "Stone and brick side of the house with a patio"),
    image("main", "08-photo-08.jpg", "Wooded backyard with lush greenery"),
  ],
};
