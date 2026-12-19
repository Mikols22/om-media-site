import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/black-farmhouse-hatfield";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/black-farmhouse-hatfield/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/black-farmhouse-hatfield.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "black-farmhouse-hatfield",
  title: "A Bold Black Modern Farmhouse — Hatfield",
  description:
    "A black-clad modern farmhouse in Hatfield by Worthington & Shagen — white oak kitchen, floating vanities and clean gables.",
  type: "Commercial",

  shoots: [
    {
      id: "crm-2026-08",
      label: "August 2026",
      date: "2026-08-28",
      source: { system: "crm", projectId: "cmnnbtpfy01983mnpjvfb18zx" },
    },
    {
      id: "main",
      label: "December 2025",
      date: "2025-12-12",
      source: { system: "hdphotohub", siteId: 2710557 },
    },
    {
      id: "s2576597",
      label: "November 2025",
      date: "2025-11-14",
      source: { system: "hdphotohub", siteId: 2576597 },
    },
  ],

  locality: "Hatfield, PA",

  industries: ["commercial", "architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Worthington & Shagen",
      role: "Builder",
    },
  ],

  intro: [
    "Two gabled wings in black against the sky, and inside a calm white-oak kitchen and baths with floating vanities.",
  ],

  images: [
    image("crm-2026-08", "01-photo-01.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 1"),
    image("crm-2026-08", "02-photo-02.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 2"),
    image("crm-2026-08", "03-photo-03.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 3"),
    image("crm-2026-08", "04-photo-04.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 4"),
    image("crm-2026-08", "05-photo-05.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 5"),
    image("crm-2026-08", "06-photo-06.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 6"),
    image("crm-2026-08", "07-photo-07.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 7"),
    image("crm-2026-08", "08-photo-08.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 8"),
    image("crm-2026-08", "09-photo-09.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 9"),
    image("crm-2026-08", "10-photo-10.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 10"),
    image("main", "01-photo-01.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 1"),
    image("main", "02-photo-02.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 2"),
    image("main", "03-photo-03.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 3"),
    image("main", "04-photo-04.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 4"),
    image("main", "05-photo-05.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 5"),
    image("main", "06-photo-06.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 6"),
    image("main", "07-photo-07.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 7"),
    image("main", "08-photo-08.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 8"),
    image("s2576597", "01-photo-01.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 1"),
    image("s2576597", "02-photo-02.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 2"),
    image("s2576597", "03-photo-03.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 3"),
    image("s2576597", "04-photo-04.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 4"),
    image("s2576597", "05-photo-05.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 5"),
    image("s2576597", "06-photo-06.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 6"),
    image("s2576597", "07-photo-07.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 7"),
    image("s2576597", "08-photo-08.jpg", "A Bold Black Modern Farmhouse — Hatfield — photo 8"),
  ],
};
