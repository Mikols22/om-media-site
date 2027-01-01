import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-upper-makefield-township-april-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-upper-makefield-township-april-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-upper-makefield-township-april-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-upper-makefield-township-april-2021",
  title: "A Stone-Front Estate with a Pool — Upper Makefield",
  description:
    "Photography of a stone-front estate home with an inground pool and sweeping wooded acreage in Upper Makefield Township, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-14",
      source: { system: "hdphotohub", siteId: 245416 },
    },
  ],

  locality: "Upper Makefield Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Upper Makefield Township home in April 2021.",
    "A stone-and-siding facade, a bright bedroom with views, a primary bath with a freestanding tub and aerial views of the pool and grounds stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-front estate home with landscaped lawn"),
    image("main", "02-photo-02.jpg", "Bedroom with large windows and a view"),
    image("main", "03-photo-03.jpg", "Primary bath with a freestanding tub and chandelier"),
    image("main", "04-photo-04.jpg", "Rear of the home with an inground pool"),
    image("main", "05-photo-05.jpg", "Aerial of the home among fields and woods"),
    image("main", "06-photo-06.jpg", "Aerial of the pool and rear lawn"),
    image("main", "07-photo-07.jpg", "Aerial over the property to the treeline"),
    image("main", "08-photo-08.jpg", "Aerial of the home at the edge of wooded hills"),
  ],
};
