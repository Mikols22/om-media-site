import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-july-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-july-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-july-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-july-2022",
  title: "A Brick Townhome in the Heart of Doylestown",
  description:
    "Interior and exterior photography of a brick townhome with a green front door and a private patio in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-28",
      source: { system: "hdphotohub", siteId: 679112 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown townhome in July 2022.",
    "The photos show a warm open living and kitchen space, a bright sitting room with French doors, a patio with outdoor seating and a classic brick facade.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red stair railing beside the house number plaque"),
    image("main", "02-photo-02.jpg", "Open living room and kitchen with a black sectional"),
    image("main", "03-photo-03.jpg", "White bathroom with a pedestal sink"),
    image("main", "04-photo-04.jpg", "Sitting room with French doors and a ceiling fan"),
    image("main", "05-photo-05.jpg", "Kitchen with wood cabinets and a gas range"),
    image("main", "06-photo-06.jpg", "Patio with a cushioned bench and dining table"),
    image("main", "07-photo-07.jpg", "Laundry room with a white washer and dryer"),
    image("main", "08-photo-08.jpg", "Brick facade with a green front door"),
  ],
};
