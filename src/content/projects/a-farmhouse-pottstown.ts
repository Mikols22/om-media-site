import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-farmhouse-pottstown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-farmhouse-pottstown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-farmhouse-pottstown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmtxctdqa0001jh04j2ti715z. */
export const project: Project = {
  slug: "a-farmhouse-pottstown",
  title: "A Beautifully Styled Farmhouse — Pottstown",
  description:
    "A farmhouse outside Pottstown, styled and photographed for its designer.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2026",
      date: "2026-10-05",
      source: { system: "crm", projectId: "cmtxctdqa0001jh04j2ti715z" },
    },
  ],

  locality: "Pottstown, PA",

  industries: ["interior-design"],
  services: ["Interior photography", "Detail photography"],

  credits: [
    {
      name: "Nancy Gracia",
      role: "Interior Designer",
      company: "Bare Root Design",
    },
  ],

  intro: [
    "A short delivered set from a half-day shoot — the details the designer wanted to be known for.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Beautifully Styled Farmhouse — Pottstown — photo 1"),
    image("main", "02-photo-02.jpg", "A Beautifully Styled Farmhouse — Pottstown — photo 2"),
    image("main", "03-photo-03.jpg", "A Beautifully Styled Farmhouse — Pottstown — photo 3"),
    image("main", "04-photo-04.jpg", "A Beautifully Styled Farmhouse — Pottstown — photo 4"),
  ],
};
