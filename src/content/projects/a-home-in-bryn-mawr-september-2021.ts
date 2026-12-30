import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-bryn-mawr-september-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-bryn-mawr-september-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-bryn-mawr-september-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-bryn-mawr-september-2021",
  title: "A Garden Retreat with a Pool — Bryn Mawr",
  description:
    "Photography of a white home with a free-form pool, lush gardens and built-in bookshelves in Bryn Mawr, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-29",
      source: { system: "hdphotohub", siteId: 283828 },
    },
  ],

  locality: "Bryn Mawr, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Bryn Mawr home in September 2021. The photos show a white house among mature trees, a free-form swimming pool set in a green garden, a library wall of built-ins and a powder room with red wainscoting.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White home with a gabled entry and brick walkway"),
    image("main", "02-photo-02.jpg", "Room with hardwood floors and built-in shelving"),
    image("main", "03-photo-03.jpg", "Side lawn and gardens beside the home"),
    image("main", "04-photo-04.jpg", "Aerial view of the home and pool among trees"),
    image("main", "05-photo-05.jpg", "Overhead view of the free-form pool"),
    image("main", "06-photo-06.jpg", "Built-in bookshelves around a painting"),
    image("main", "07-photo-07.jpg", "Powder room with red wainscoting and a pedestal sink"),
    image("main", "08-photo-08.jpg", "Room with wood-panelled doors and a stone wall"),
  ],
};
