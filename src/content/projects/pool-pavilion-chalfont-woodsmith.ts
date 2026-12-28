import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/pool-pavilion-chalfont-woodsmith";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/pool-pavilion-chalfont-woodsmith/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/pool-pavilion-chalfont-woodsmith.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "pool-pavilion-chalfont-woodsmith",
  title: "A Timber Pool Pavilion — Chalfont",
  description:
    "Outdoor living photography of a timber pool pavilion with an outdoor kitchen in Chalfont, PA, built by Woodsmith Construction and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-11",
      source: { system: "hdphotohub", siteId: 594740 },
    },
  ],

  locality: "Chalfont, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Woodsmith Construction",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Chalfont pool pavilion by Woodsmith Construction in July 2022.",
    "The photos show a freeform pool with a paver deck, a cedar-framed pavilion with exposed trusses, outdoor dining and lounge seating and an outdoor kitchen.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the pool and pavilion in a meadow"),
    image("main", "02-photo-02.jpg", "Timber pavilion beside the fenced pool"),
    image("main", "03-photo-03.jpg", "Pool and pavilion among trees"),
    image("main", "04-photo-04.jpg", "Freeform pool in front of the pavilion"),
    image("main", "05-photo-05.jpg", "Exposed timber trusses of the pavilion"),
    image("main", "06-photo-06.jpg", "Dining and lounge seating under the pavilion"),
    image("main", "07-photo-07.jpg", "Pavilion beyond the pool and patio"),
    image("main", "08-photo-08.jpg", "Outdoor kitchen and seating beneath the timber roof"),
  ],
};
