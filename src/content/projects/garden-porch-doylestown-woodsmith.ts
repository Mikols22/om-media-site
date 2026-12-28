import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/garden-porch-doylestown-woodsmith";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/garden-porch-doylestown-woodsmith/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/garden-porch-doylestown-woodsmith.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "garden-porch-doylestown-woodsmith",
  title: "A Screened Garden Porch — Doylestown",
  description:
    "Outdoor living photography of a screened porch and deck set into a garden in Doylestown, PA, built by Woodsmith Construction and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-12",
      source: { system: "hdphotohub", siteId: 594742 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Woodsmith Construction",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown porch by Woodsmith Construction in July 2022.",
    "The photos show a white screened porch among flowering gardens, a wood-ceilinged interior with navy seating, a deck with dining under string lights and a covered outdoor TV area.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Screened porch and deck among garden plantings"),
    image("main", "02-photo-02.jpg", "Deck and porch framed by flowering trees"),
    image("main", "03-photo-03.jpg", "White porch above the lawn and garden beds"),
    image("main", "04-photo-04.jpg", "Porch interior with a wood ceiling and navy seating"),
    image("main", "05-photo-05.jpg", "Deck with dining set and string lights"),
    image("main", "06-photo-06.jpg", "Covered outdoor area with a TV and seating"),
  ],
};
