import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/lake-harmony-rental";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/lake-harmony-rental/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/lake-harmony-rental.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "lake-harmony-rental",
  title: "A Mountain Rental — Lake Harmony",
  description:
    "Photography of a ski-country vacation rental and its surroundings at Lake Harmony in the Poconos, PA, for Pocono Mountain Rentals, including drone views over the snowy slopes, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-02",
      source: { system: "hdphotohub", siteId: 1951698 },
    },
  ],

  locality: "Lake Harmony, PA",

  industries: ["hospitality"],
  services: ["Hotel photography", "Interior photography"],

  credits: [
    {
      name: "Pocono Mountain Rentals",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed this Lake Harmony rental for Pocono Mountain Rentals in February 2025.",
    "The photos show aerial views of the ski slopes and the frozen lake, snowy winter roads and the local landmarks and signs that guests pass nearby.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of snow-covered ski slopes beside a frozen lake"),
    image("main", "02-photo-02.jpg", "Snowy frozen lake with homes along the shoreline"),
    image("main", "03-photo-03.jpg", "Winding snow-covered road through the trees"),
    image("main", "04-photo-04.jpg", "Roadside sign in a wooded winter setting"),
    image("main", "05-photo-05.jpg", "Small building beside a snowy parking area"),
    image("main", "06-photo-06.jpg", "Stone-and-brick sign pillar with snow on the ground"),
    image("main", "07-photo-07.jpg", "Roadside sign among evergreens in winter"),
    image("main", "08-photo-08.jpg", "Wooden community sign in a snowy wooded area"),
  ],
};
