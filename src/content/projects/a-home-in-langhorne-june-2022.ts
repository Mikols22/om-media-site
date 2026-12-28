import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-langhorne-june-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-langhorne-june-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-langhorne-june-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-langhorne-june-2022",
  title: "A Bright Ranch with a Covered Patio — Langhorne",
  description:
    "Interior and exterior photography of a brick-and-siding home with a covered back patio in Langhorne, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-27",
      source: { system: "hdphotohub", siteId: 627931 },
    },
  ],

  locality: "Langhorne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Langhorne home in June 2022.",
    "The photos show a brick front porch with flowers, a white kitchen with a skylight and island seating, a sunny living room, a pastel bedroom and a covered patio overlooking the yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home set back from a tree-lined road"),
    image("main", "02-photo-02.jpg", "Brick front porch with potted flowers"),
    image("main", "03-photo-03.jpg", "White kitchen with island seating and a dining table"),
    image("main", "04-photo-04.jpg", "Stainless refrigerator beside grey cabinets"),
    image("main", "05-photo-05.jpg", "Living room with a staircase and large window"),
    image("main", "06-photo-06.jpg", "Pastel bedroom with white furniture"),
    image("main", "07-photo-07.jpg", "Backyard with a lawn and patio"),
    image("main", "08-photo-08.jpg", "Covered patio with outdoor seating and plants"),
  ],
};
