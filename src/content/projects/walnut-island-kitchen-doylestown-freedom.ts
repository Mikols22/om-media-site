import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/walnut-island-kitchen-doylestown-freedom";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/walnut-island-kitchen-doylestown-freedom/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/walnut-island-kitchen-doylestown-freedom.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "walnut-island-kitchen-doylestown-freedom",
  title: "A Walnut-Island Kitchen — Doylestown",
  description:
    "A white kitchen with a walnut-topped island in Doylestown by Freedom General Contractors.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2026",
      date: "2026-01-05",
      source: { system: "hdphotohub", siteId: 2735375 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Freedom General Contractors",
      role: "General Contractor",
    },
  ],

  intro: [
    "Bright white cabinetry around a warm walnut island, photographed from above and at counter height.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Walnut-Island Kitchen — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "A Walnut-Island Kitchen — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "A Walnut-Island Kitchen — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "A Walnut-Island Kitchen — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "A Walnut-Island Kitchen — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "A Walnut-Island Kitchen — Doylestown — photo 6"),
  ],
};
