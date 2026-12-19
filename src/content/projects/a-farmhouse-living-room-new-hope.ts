import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-farmhouse-living-room-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-farmhouse-living-room-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-farmhouse-living-room-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtbvi00n53mnpj32qlfbf. */
export const project: Project = {
  slug: "a-farmhouse-living-room-new-hope",
  title: "A Vaulted Farmhouse Great Room — New Hope",
  description:
    "A farmhouse great room and kitchen outside New Hope, furnished by Susan Taylor.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2026",
      date: "2026-02-26",
      source: { system: "crm", projectId: "cmnnbtbvi00n53mnpj32qlfbf" },
    },
  ],

  locality: "New Hope, PA",

  industries: ["interior-design"],
  services: ["Interior photography"],

  credits: [
    {
      name: "Susan Taylor",
      role: "Interior Designer",
      company: "Be Susan Design",
    },
  ],

  intro: [
    "A vaulted timber ceiling, a stone fireplace and navy velvet chairs.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Vaulted Farmhouse Great Room — New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "A Vaulted Farmhouse Great Room — New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "A Vaulted Farmhouse Great Room — New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "A Vaulted Farmhouse Great Room — New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "A Vaulted Farmhouse Great Room — New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "A Vaulted Farmhouse Great Room — New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "A Vaulted Farmhouse Great Room — New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "A Vaulted Farmhouse Great Room — New Hope — photo 8"),
    image("main", "09-photo-09.jpg", "A Vaulted Farmhouse Great Room — New Hope — photo 9"),
  ],
};
