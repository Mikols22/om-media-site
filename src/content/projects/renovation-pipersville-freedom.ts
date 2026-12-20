import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/renovation-pipersville-freedom";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/renovation-pipersville-freedom/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/renovation-pipersville-freedom.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "renovation-pipersville-freedom",
  title: "A Renovation Taking Shape — Pipersville",
  description:
    "Construction photography of a whole-house renovation in Pipersville, PA by Freedom General Contractors.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2025",
      date: "2025-12-22",
      source: { system: "hdphotohub", siteId: 2707094 },
    },
  ],

  locality: "Pipersville, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Freedom General Contractors",
      role: "General Contractor",
    },
  ],

  intro: [
    "OM Media photographed this renovation in progress for Freedom General Contractors in December 2025.",
    "The set shows the framing, opened-up ceilings and the crew at work as the house is rebuilt from the inside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Exterior of the house under renovation"),
    image("main", "02-photo-02.jpg", "Framed interior with new subfloor"),
    image("main", "03-photo-03.jpg", "Vaulted framing and clerestory windows"),
    image("main", "04-photo-04.jpg", "Framed walls and new window openings"),
    image("main", "05-photo-05.jpg", "Lower level opened up for renovation"),
    image("main", "06-photo-06.jpg", "Crew member working on the ceiling"),
    image("main", "07-photo-07.jpg", "Wheelbarrow and tools on site"),
    image("main", "08-photo-08.jpg", "Crew mixing materials"),
  ],
};
