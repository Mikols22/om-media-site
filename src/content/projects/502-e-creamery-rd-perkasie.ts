import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/502-e-creamery-rd-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/502-e-creamery-rd-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/502-e-creamery-rd-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "502-e-creamery-rd-perkasie",
  title: "502 E Creamery Rd, Perkasie",
  description:
    "Real estate photography of 502 E Creamery Rd, a Cape Cod home with a sunroom, a loft with a ladder and a see-through fireplace in Perkasie, PA, listed by Laurie Dau and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-28",
      source: { system: "hdphotohub", siteId: 1999217 },
    },
  ],

  address: "502 E Creamery Rd, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Laurie Dau",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 502 E Creamery Rd in Perkasie in February 2025.",
    "The photos show the Cape Cod with dormers, a loft reached by a wooden ladder, a sunroom with French doors and a wood stove, a sunny bedroom, a coral entry hall and a see-through fireplace between living spaces.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cape Cod home with dormers on a broad lawn"),
    image("main", "02-photo-02.jpg", "Bright loft with a wooden ladder and white cabinets"),
    image("main", "03-photo-03.jpg", "Sunroom with French doors and a black wood stove"),
    image("main", "04-photo-04.jpg", "Sunny bedroom with a pink bench and large windows"),
    image("main", "05-photo-05.jpg", "Dining nook with a pendant light and wood table"),
    image("main", "06-photo-06.jpg", "Coral entry hall with a coat bench and front door"),
    image("main", "07-photo-07.jpg", "See-through fireplace between French doors"),
    image("main", "08-photo-08.jpg", "Wooded backyard with open grass"),
  ],
};
