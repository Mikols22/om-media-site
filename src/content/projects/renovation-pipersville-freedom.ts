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
    "A whole-house renovation in Pipersville by Freedom General Contractors, photographed while the structure was open.",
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
    "Progress coverage: the crew, the new framing and the old house opened up before the finishes went in.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Renovation Taking Shape — Pipersville — photo 1"),
    image("main", "02-photo-02.jpg", "A Renovation Taking Shape — Pipersville — photo 2"),
    image("main", "03-photo-03.jpg", "A Renovation Taking Shape — Pipersville — photo 3"),
    image("main", "04-photo-04.jpg", "A Renovation Taking Shape — Pipersville — photo 4"),
    image("main", "05-photo-05.jpg", "A Renovation Taking Shape — Pipersville — photo 5"),
    image("main", "06-photo-06.jpg", "A Renovation Taking Shape — Pipersville — photo 6"),
    image("main", "07-photo-07.jpg", "A Renovation Taking Shape — Pipersville — photo 7"),
    image("main", "08-photo-08.jpg", "A Renovation Taking Shape — Pipersville — photo 8"),
  ],
};
