import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/podcast-gemmi-construction";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/podcast-gemmi-construction/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/podcast-gemmi-construction.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "podcast-gemmi-construction",
  title: "Podcast Recording — Gemmi Construction",
  description:
    "Behind-the-scenes photographs from a podcast recording with John Gemmi of Gemmi Construction in the OM Media studio.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2025",
      date: "2025-12-09",
      source: { system: "hdphotohub", siteId: 2696994 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Podcast production", "Photography"],

  credits: [
    {
      name: "Gemmi Construction",
      role: "Client",
    },
  ],

  intro: [
    "Stills from the studio during a podcast session — the host and guest at the table, the set, and portraits made between takes.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Podcast Recording — Gemmi Construction — photo 1"),
    image("main", "02-photo-02.jpg", "Podcast Recording — Gemmi Construction — photo 2"),
    image("main", "03-photo-03.jpg", "Podcast Recording — Gemmi Construction — photo 3"),
    image("main", "04-photo-04.jpg", "Podcast Recording — Gemmi Construction — photo 4"),
    image("main", "05-photo-05.jpg", "Podcast Recording — Gemmi Construction — photo 5"),
    image("main", "06-photo-06.jpg", "Podcast Recording — Gemmi Construction — photo 6"),
  ],
};
