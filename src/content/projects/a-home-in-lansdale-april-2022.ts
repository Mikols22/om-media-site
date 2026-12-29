import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-lansdale-april-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-lansdale-april-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-lansdale-april-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-lansdale-april-2022",
  title: "A Poolside Colonial — Lansdale",
  description:
    "Photography and aerial views of a white colonial with an in-ground pool, leather-furnished family room and landscaped backyard in Lansdale, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-01",
      source: { system: "hdphotohub", siteId: 513182 },
    },
  ],

  locality: "Lansdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Lansdale colonial in April 2022.",
    "The photos show a leather sectional family room, a dining room with marble columns, a sparkling pool behind the house and drone views over the neighborhood.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial with a two-car garage and green lawn"),
    image("main", "02-photo-02.jpg", "Family room with a brown leather sofa and ottoman"),
    image("main", "03-photo-03.jpg", "Dining room with a marble column and decorative sculpture"),
    image("main", "04-photo-04.jpg", "Bedroom with a wood dresser and grey bedding"),
    image("main", "05-photo-05.jpg", "Rear of the home with an in-ground pool and patio"),
    image("main", "06-photo-06.jpg", "Aerial view of the neighborhood street and homes"),
    image("main", "07-photo-07.jpg", "Aerial view of the home and pool among neighboring yards"),
    image("main", "08-photo-08.jpg", "Overhead view of the pool, patio and fenced yard"),
  ],
};
