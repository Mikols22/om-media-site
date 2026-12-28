import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-perkasie-july-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-perkasie-july-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-perkasie-july-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-perkasie-july-2022",
  title: "A Colourful Colonial on a Wide Lawn — Perkasie",
  description:
    "Interior and exterior photography of a two-story colonial with a fireplace and expansive lawn in Perkasie, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-05",
      source: { system: "hdphotohub", siteId: 644065 },
    },
  ],

  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Perkasie home in July 2022.",
    "The photos show a long driveway up to the house, a gas fireplace with a wood mantel, a sunny yellow kitchen, a bold pink bedroom and a large green backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home at the top of a long driveway"),
    image("main", "02-photo-02.jpg", "Entry with a white staircase and oval-glass door"),
    image("main", "03-photo-03.jpg", "Gas fireplace with a wood mantel"),
    image("main", "04-photo-04.jpg", "Yellow kitchen with sliding doors to the yard"),
    image("main", "05-photo-05.jpg", "Laundry room with a washer and dryer"),
    image("main", "06-photo-06.jpg", "Bedroom with bright pink walls and a ceiling fan"),
    image("main", "07-photo-07.jpg", "Rear of the home across the lawn"),
    image("main", "08-photo-08.jpg", "Backyard with mature trees and garden"),
  ],
};
