import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/stone-manor-renovation-gladwyne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/stone-manor-renovation-gladwyne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/stone-manor-renovation-gladwyne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "stone-manor-renovation-gladwyne",
  title: "A Stone Manor Renovation — Gladwyne",
  description:
    "A stone manor in Gladwyne renovated by Joe Rayer — the house on its lawn, the new joinery and the builders on site.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-09",
      source: { system: "hdphotohub", siteId: 866214 },
    },
  ],

  locality: "Gladwyne, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Joe Rayer",
      role: "Builder",
    },
  ],

  intro: [
    "A large renovation recorded for the builder: the restored stone house, new woodwork inside and the team reviewing plans.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Stone Manor Renovation — Gladwyne — photo 1"),
    image("main", "02-photo-02.jpg", "A Stone Manor Renovation — Gladwyne — photo 2"),
    image("main", "03-photo-03.jpg", "A Stone Manor Renovation — Gladwyne — photo 3"),
    image("main", "04-photo-04.jpg", "A Stone Manor Renovation — Gladwyne — photo 4"),
    image("main", "05-photo-05.jpg", "A Stone Manor Renovation — Gladwyne — photo 5"),
    image("main", "06-photo-06.jpg", "A Stone Manor Renovation — Gladwyne — photo 6"),
    image("main", "07-photo-07.jpg", "A Stone Manor Renovation — Gladwyne — photo 7"),
    image("main", "08-photo-08.jpg", "A Stone Manor Renovation — Gladwyne — photo 8"),
  ],
};
