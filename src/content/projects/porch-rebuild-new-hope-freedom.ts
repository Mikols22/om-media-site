import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/porch-rebuild-new-hope-freedom";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/porch-rebuild-new-hope-freedom/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/porch-rebuild-new-hope-freedom.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "porch-rebuild-new-hope-freedom",
  title: "A Rebuilt Front Porch — New Hope",
  description:
    "Photography of a rebuilt columned front porch on a stone colonial in New Hope, PA by Freedom General Contractors.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2026",
      date: "2026-03-27",
      source: { system: "hdphotohub", siteId: 2918059 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Freedom General Contractors",
      role: "General Contractor",
    },
  ],

  intro: [
    "OM Media photographed this porch project for Freedom General Contractors in March 2026.",
    "New columns, a beadboard ceiling and fresh white trim give this Bucks County stone colonial a classic, welcoming entry.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Rebuilt front porch with white columns"),
    image("main", "02-photo-02.jpg", "Stone colonial with a red door and new porch"),
    image("main", "03-photo-03.jpg", "Column base against the original stone wall"),
    image("main", "04-photo-04.jpg", "Beadboard porch ceiling and crown trim"),
    image("main", "05-photo-05.jpg", "Freedom General Contractors truck in the drive"),
    image("main", "06-photo-06.jpg", "Stone colonial among spring trees"),
    image("main", "07-photo-07.jpg", "Front of the house with the restored porch"),
    image("main", "08-photo-08.jpg", "Contractor standing by the finished porch"),
  ],
};
