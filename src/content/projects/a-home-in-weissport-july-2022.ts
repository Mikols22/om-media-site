import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-weissport-july-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-weissport-july-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-weissport-july-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-weissport-july-2022",
  title: "A Plant-Filled Commercial Space — Weissport",
  description:
    "Interior and aerial photography of a commercial building with a plant-filled open hall and wood-built rooms in Weissport, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-08",
      source: { system: "hdphotohub", siteId: 634681 },
    },
  ],

  locality: "Weissport, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Weissport property in July 2022.",
    "The photos show a bright hall filled with plants and seating under skylights, wood-framed booths, a bar counter, sliding barn doors and aerial views of the building and town.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Open hall filled with plants and seating"),
    image("main", "02-photo-02.jpg", "Plant-lined hall with tables under skylights"),
    image("main", "03-photo-03.jpg", "Wood-framed booths along a corridor"),
    image("main", "04-photo-04.jpg", "Counter with bar stools and wood shelving"),
    image("main", "05-photo-05.jpg", "Sliding barn doors beside a lounge area"),
    image("main", "06-photo-06.jpg", "Restroom with white partition stalls"),
    image("main", "07-photo-07.jpg", "Aerial view of the building and parking lot"),
    image("main", "08-photo-08.jpg", "Aerial view of the property and surrounding town"),
  ],
};
