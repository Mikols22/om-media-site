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
    "Interior photography of a styled farmhouse dining room and study near Pottstown, PA, designed by Nancy Gracia of Bare Root Design.",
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
    "OM Media photographed this farmhouse for Bare Root Design in October 2026, focusing on the dining room, built-in shelving and the finishing details the designer is known for.",
    "A lantern chandelier, a long wood table and a bright floral centrepiece give the rooms a warm, collected feel.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Built-in bookshelves styled with books and pottery"),
    image("main", "02-photo-02.jpg", "Farmhouse dining room under an iron lantern chandelier"),
    image("main", "03-photo-03.jpg", "Long dining table set for a gathering"),
    image("main", "04-photo-04.jpg", "Yellow flowers and candles styled on the table"),
  ],
};
