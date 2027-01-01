import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-lehighton-may-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-lehighton-may-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-lehighton-may-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-lehighton-may-2021",
  title: "A Mountain-View Ranch with a Big Garage — Lehighton",
  description:
    "Photography of a ranch home with a wraparound deck, oversized garage and wooded mountain views in Lehighton, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-20",
      source: { system: "hdphotohub", siteId: 271301 },
    },
  ],

  locality: "Lehighton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Lehighton home in May 2021.",
    "A long ranch set against green hills, a spacious deck with picnic seating, a roomy multi-car garage and an open kitchen with a breakfast bar stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home and garage with green hills behind"),
    image("main", "02-photo-02.jpg", "Deck with a picnic table beside the grey-sided home"),
    image("main", "03-photo-03.jpg", "Bathroom with teal curtains and a round mirror"),
    image("main", "04-photo-04.jpg", "Bathroom with a double vanity and wide mirror"),
    image("main", "05-photo-05.jpg", "Spacious garage with a pickup truck and workspace"),
    image("main", "06-photo-06.jpg", "Kitchen with wood cabinets and a breakfast bar"),
    image("main", "07-photo-07.jpg", "Ranch home with a deck above a sloping lawn"),
    image("main", "08-photo-08.jpg", "Long ranch home and gravel drive against wooded hills"),
  ],
};
