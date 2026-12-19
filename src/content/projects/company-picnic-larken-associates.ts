import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/company-picnic-larken-associates";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/company-picnic-larken-associates/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/company-picnic-larken-associates.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmr9qilf9000bl404gj1uoxj6. */
export const project: Project = {
  slug: "company-picnic-larken-associates",
  title: "Company Picnic — Larken Associates",
  description:
    "Two summers of Larken Associates’ company picnic — a live band under the tent and a field full of families.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2026",
      date: "2026-07-16",
      source: { system: "crm", projectId: "cmr9qilf9000bl404gj1uoxj6" },
    },
    {
      id: "shoot-2",
      label: "July 2025",
      date: "2025-07-21",
      source: { system: "crm", projectId: "cmnnbtykf01ns3mnpdtpgc9ks" },
    },
  ],

  locality: "Glen Gardner, NJ",

  industries: ["events"],
  services: ["Event photography"],


  intro: [
    "Event coverage two years running, including the company’s sixtieth-anniversary picnic.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Company Picnic — Larken Associates — photo 1"),
    image("main", "02-photo-02.jpg", "Company Picnic — Larken Associates — photo 2"),
    image("main", "03-photo-03.jpg", "Company Picnic — Larken Associates — photo 3"),
    image("main", "04-photo-04.jpg", "Company Picnic — Larken Associates — photo 4"),
    image("main", "05-photo-05.jpg", "Company Picnic — Larken Associates — photo 5"),
    image("main", "06-photo-06.jpg", "Company Picnic — Larken Associates — photo 6"),
    image("main", "07-photo-07.jpg", "Company Picnic — Larken Associates — photo 7"),
    image("main", "08-photo-08.jpg", "Company Picnic — Larken Associates — photo 8"),
    image("main", "09-photo-09.jpg", "Company Picnic — Larken Associates — photo 9"),
    image("main", "10-photo-10.jpg", "Company Picnic — Larken Associates — photo 10"),
    image("shoot-2", "01-photo-01.jpg", "Company Picnic — Larken Associates — photo 1"),
    image("shoot-2", "02-photo-02.jpg", "Company Picnic — Larken Associates — photo 2"),
    image("shoot-2", "03-photo-03.jpg", "Company Picnic — Larken Associates — photo 3"),
    image("shoot-2", "04-photo-04.jpg", "Company Picnic — Larken Associates — photo 4"),
    image("shoot-2", "05-photo-05.jpg", "Company Picnic — Larken Associates — photo 5"),
    image("shoot-2", "06-photo-06.jpg", "Company Picnic — Larken Associates — photo 6"),
    image("shoot-2", "07-photo-07.jpg", "Company Picnic — Larken Associates — photo 7"),
    image("shoot-2", "08-photo-08.jpg", "Company Picnic — Larken Associates — photo 8"),
    image("shoot-2", "09-photo-09.jpg", "Company Picnic — Larken Associates — photo 9"),
    image("shoot-2", "10-photo-10.jpg", "Company Picnic — Larken Associates — photo 10"),
  ],
};
