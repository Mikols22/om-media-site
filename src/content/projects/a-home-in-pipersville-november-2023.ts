import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-pipersville-november-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-pipersville-november-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-pipersville-november-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-pipersville-november-2023",
  title: "A Country Colonial with a Barn and Pond — Pipersville",
  description:
    "Real estate photography of a country colonial with a barn and pond in Pipersville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-04",
      source: { system: "hdphotohub", siteId: 1202647 },
    },
  ],

  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Pipersville home in November 2023.",
    "The photos show a long colonial among mature trees, a beamed room with a brick fireplace, a navy-papered bath, bright rooms with warm colors, a weathered barn and a pond seen from the air.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Country colonial among mature trees"),
    image("main", "02-photo-02.jpg", "Room with green beams and a brick fireplace"),
    image("main", "03-photo-03.jpg", "Bathroom with navy wallpaper"),
    image("main", "04-photo-04.jpg", "Room with rose walls and wood floors"),
    image("main", "05-photo-05.jpg", "Upstairs room with yellow walls"),
    image("main", "06-photo-06.jpg", "Weathered wood barn beside a fence"),
    image("main", "07-photo-07.jpg", "Aerial view of the pond and fields"),
    image("main", "08-photo-08.jpg", "Colonial home with fall foliage"),
  ],
};
