import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/marble-bath-newtown-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/marble-bath-newtown-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/marble-bath-newtown-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "marble-bath-newtown-gemmi",
  title: "A Marble Bath — Newtown",
  description:
    "Photography of a renovated marble bathroom in Newtown, PA, built by Gemmi Construction, photographed by OM Media — with a small canine inspector.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-25",
      source: { system: "hdphotohub", siteId: 1568766 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "OM Media photographed this Newtown bath for Gemmi Construction in June 2024.",
    "The photos highlight a brass lavatory sign, marble surfaces, white cabinetry and a glass shower, plus a fluffy little dog checking the work.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brass 'Lavatory' sign on a wood door"),
    image("main", "02-photo-02.jpg", "Wood door opening to a white bathroom"),
    image("main", "03-photo-03.jpg", "Close-up of a white sink on a marble countertop"),
    image("main", "04-photo-04.jpg", "White cabinet corner with marble shelving"),
    image("main", "05-photo-05.jpg", "Close-up of white marble slab"),
    image("main", "06-photo-06.jpg", "Bathroom with white cabinetry and a window"),
    image("main", "07-photo-07.jpg", "Small white dog sitting on marble floor"),
    image("main", "08-photo-08.jpg", "Small white dog sitting in a glass shower"),
  ],
};
