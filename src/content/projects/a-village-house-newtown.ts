import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-village-house-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-village-house-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-village-house-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmq6s3vk10003l504pm8b3b2q. */
export const project: Project = {
  slug: "a-village-house-newtown",
  title: "A Historic Village Home — Newtown",
  description:
    "An 1800 house in Newtown village, photographed twice — a green kitchen and the restored rooms around it.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2026",
      date: "2026-06-09",
      source: { system: "crm", projectId: "cmq6s3vk10003l504pm8b3b2q" },
    },
    {
      id: "shoot-2",
      label: "March 2026",
      date: "2026-03-10",
      source: { system: "crm", projectId: "cmnnbtavr00lh3mnp4u6l6gwd" },
    },
  ],

  locality: "Newtown, PA",

  industries: ["interior-design"],
  services: ["Interior photography", "Social media reels"],

  credits: [
    {
      name: "Nancy Gracia",
      role: "Interior Designer",
      company: "Bare Root Design",
    },
  ],

  intro: [
    "Two shoots at the same old house, months apart, for the designer and the cabinetmaker who worked on it.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Historic Village Home — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "A Historic Village Home — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "A Historic Village Home — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "A Historic Village Home — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "A Historic Village Home — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "A Historic Village Home — Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "A Historic Village Home — Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "A Historic Village Home — Newtown — photo 8"),
    image("main", "09-photo-09.jpg", "A Historic Village Home — Newtown — photo 9"),
    image("main", "10-photo-10.jpg", "A Historic Village Home — Newtown — photo 10"),
    image("shoot-2", "01-photo-01.jpg", "A Historic Village Home — Newtown — photo 1"),
    image("shoot-2", "02-photo-02.jpg", "A Historic Village Home — Newtown — photo 2"),
    image("shoot-2", "03-photo-03.jpg", "A Historic Village Home — Newtown — photo 3"),
    image("shoot-2", "04-photo-04.jpg", "A Historic Village Home — Newtown — photo 4"),
    image("shoot-2", "05-photo-05.jpg", "A Historic Village Home — Newtown — photo 5"),
    image("shoot-2", "06-photo-06.jpg", "A Historic Village Home — Newtown — photo 6"),
    image("shoot-2", "07-photo-07.jpg", "A Historic Village Home — Newtown — photo 7"),
    image("shoot-2", "08-photo-08.jpg", "A Historic Village Home — Newtown — photo 8"),
    image("shoot-2", "09-photo-09.jpg", "A Historic Village Home — Newtown — photo 9"),
    image("shoot-2", "10-photo-10.jpg", "A Historic Village Home — Newtown — photo 10"),
  ],
};
