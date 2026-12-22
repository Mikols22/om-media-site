import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/living-room-bath-jamison";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/living-room-bath-jamison/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/living-room-bath-jamison.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "living-room-bath-jamison",
  title: "A Bright White Living Room and Kitchen — Jamison",
  description:
    "Interior photography of a bright white living room with arched windows, an open white kitchen and a renovated bath in Jamison, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-19",
      source: { system: "hdphotohub", siteId: 1470006 },
    },
  ],

  locality: "Jamison, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Jamison interior in June 2024.",
    "The photos show a living room with arched windows and a fireplace, a white kitchen with a dark island and brass pendants, layered neutral seating and a warm renovated bath.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White living room with a fireplace, arched windows and lanterns"),
    image("main", "02-photo-02.jpg", "White kitchen with a dark island and brass pendant lights"),
    image("main", "03-photo-03.jpg", "Living room seating with a leather ottoman"),
    image("main", "04-photo-04.jpg", "Kitchen island with bar stools and brass pendants"),
    image("main", "05-photo-05.jpg", "Arched window wall above a fireplace and dining table"),
    image("main", "06-photo-06.jpg", "White kitchen with a dark island and yellow pendant lights"),
    image("main", "07-photo-07.jpg", "Woven armchair beside a bright window"),
    image("main", "08-photo-08.jpg", "Bathroom with a dark vanity and warm lighting"),
  ],
};
