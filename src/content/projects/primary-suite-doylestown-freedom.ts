import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/primary-suite-doylestown-freedom";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/primary-suite-doylestown-freedom/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/primary-suite-doylestown-freedom.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "primary-suite-doylestown-freedom",
  title: "A Primary Suite — Doylestown",
  description:
    "Interior photography of a renovated primary suite in Doylestown, PA by Freedom General Contractors — vaulted ceiling, barn doors and a freestanding tub.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2026",
      date: "2026-01-05",
      source: { system: "hdphotohub", siteId: 2735262 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Freedom General Contractors",
      role: "General Contractor",
    },
  ],

  intro: [
    "OM Media photographed this primary suite for Freedom General Contractors in January 2026.",
    "A vaulted ceiling with a timber beam, rustic sliding barn doors and a bath with a freestanding tub create a calm, retreat-like space.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Primary bedroom with a vaulted ceiling"),
    image("main", "02-photo-02.jpg", "Rustic barn doors open to the bath"),
    image("main", "03-photo-03.jpg", "Bedroom with a timber beam and bench"),
    image("main", "04-photo-04.jpg", "Barn door beside the dresser"),
    image("main", "05-photo-05.jpg", "Freestanding tub by the windows"),
    image("main", "06-photo-06.jpg", "Vaulted bedroom from the doorway"),
    image("main", "07-photo-07.jpg", "Bath vanity and glass shower"),
    image("main", "08-photo-08.jpg", "Bedroom alcove with soft lighting"),
  ],
};
