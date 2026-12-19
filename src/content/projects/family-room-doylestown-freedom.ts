import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/family-room-doylestown-freedom";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/family-room-doylestown-freedom/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/family-room-doylestown-freedom.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "family-room-doylestown-freedom",
  title: "A Family Room and Bath — Doylestown",
  description:
    "A family room with a green feature wall, a bar and a tiled bath in Doylestown, by Freedom General Contractors.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2026",
      date: "2026-02-02",
      source: { system: "hdphotohub", siteId: 2735234 },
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
    "A finished lower level with a media wall, a wet bar and a walk-in shower.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Family Room and Bath — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "A Family Room and Bath — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "A Family Room and Bath — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "A Family Room and Bath — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "A Family Room and Bath — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "A Family Room and Bath — Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "A Family Room and Bath — Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "A Family Room and Bath — Doylestown — photo 8"),
  ],
};
