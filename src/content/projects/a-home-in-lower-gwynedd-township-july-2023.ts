import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-lower-gwynedd-township-july-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-lower-gwynedd-township-july-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-lower-gwynedd-township-july-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-lower-gwynedd-township-july-2023",
  title: "A Warm Traditional Home with a Wood-Panelled Bar — Lower Gwynedd",
  description:
    "Interior photography of a traditional home in Lower Gwynedd Township, PA, with a sunroom, rich wood cabinetry and a built-in bar, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-27",
      source: { system: "hdphotohub", siteId: 1066114 },
    },
  ],

  locality: "Lower Gwynedd Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Lower Gwynedd Township home in July 2023.",
    "Highlights include a curved oak staircase, a bright sunroom wrapped in windows, a wood-panelled bar with glass-front cabinets and a sitting area beneath a vaulted ceiling.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry foyer with curved oak staircase and white railings"),
    image("main", "02-photo-02.jpg", "Kitchen corner with wood cabinets and white counters"),
    image("main", "03-photo-03.jpg", "Eat-in kitchen with island, wood cabinetry and dining table"),
    image("main", "04-photo-04.jpg", "Sunroom with ceiling fan, sofas and windows on three sides"),
    image("main", "05-photo-05.jpg", "Built-in bar with dark wood cabinetry and lit glass-front cabinets"),
    image("main", "06-photo-06.jpg", "Bedroom with leather armchair and doors to the garden"),
    image("main", "07-photo-07.jpg", "Vaulted upstairs bedroom with seating area and skylights"),
    image("main", "08-photo-08.jpg", "Nursery with crib, rocking chair and large windows"),
  ],
};
