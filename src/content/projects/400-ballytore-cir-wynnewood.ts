import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/400-ballytore-cir-wynnewood";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/400-ballytore-cir-wynnewood/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/400-ballytore-cir-wynnewood.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "400-ballytore-cir-wynnewood",
  title: "400 Ballytore Cir, Wynnewood",
  description:
    "Real estate photography of 400 Ballytore Cir, a Tudor-style home with a stone fireplace and vaulted rooms in Wynnewood, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-16",
      source: { system: "hdphotohub", siteId: 835864 },
    },
  ],

  address: "400 Ballytore Cir, Wynnewood, PA",
  locality: "Wynnewood, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 400 Ballytore Cir in January 2023.",
    "The photos show a half-timbered Tudor exterior, a cherry-wood kitchen, a living room with a stone fireplace, a vaulted sunlit room and a bright white bath.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Tudor-style home with half-timbering among tall trees"),
    image("main", "02-photo-02.jpg", "Kitchen with cherry cabinets, granite counters and a chandelier"),
    image("main", "03-photo-03.jpg", "Living room with a stone fireplace and glass doors"),
    image("main", "04-photo-04.jpg", "Vaulted room with hardwood floors and a ceiling fan"),
    image("main", "05-photo-05.jpg", "White bathroom with a tiled tub and vanity"),
    image("main", "06-photo-06.jpg", "Rear of the home with a deck and stucco walls"),
    image("main", "07-photo-07.jpg", "Front of the Tudor home on a wide lawn"),
  ],
};
