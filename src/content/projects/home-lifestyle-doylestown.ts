import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/home-lifestyle-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/home-lifestyle-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/home-lifestyle-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "home-lifestyle-doylestown",
  title: "Home Lifestyle — Doylestown",
  description:
    "Lifestyle pictures made in new Doylestown homes — a family in the kitchen and a homeowner at the front door.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-28",
      source: { system: "hdphotohub", siteId: 1216091 },
    },
    {
      id: "s452581",
      label: "January 2022",
      date: "2022-01-17",
      source: { system: "hdphotohub", siteId: 452581 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["lifestyle"],
  services: ["Lifestyle photography", "Portrait photography"],


  intro: [
    "A builder's finished houses look better with people in them. These sessions put the owners back in their homes for the marketing pictures.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home Lifestyle — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "Home Lifestyle — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "Home Lifestyle — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "Home Lifestyle — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "Home Lifestyle — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "Home Lifestyle — Doylestown — photo 6"),
    image("s452581", "01-photo-01.jpg", "Home Lifestyle — Doylestown — photo 1"),
    image("s452581", "02-photo-02.jpg", "Home Lifestyle — Doylestown — photo 2"),
    image("s452581", "03-photo-03.jpg", "Home Lifestyle — Doylestown — photo 3"),
    image("s452581", "04-photo-04.jpg", "Home Lifestyle — Doylestown — photo 4"),
    image("s452581", "05-photo-05.jpg", "Home Lifestyle — Doylestown — photo 5"),
    image("s452581", "06-photo-06.jpg", "Home Lifestyle — Doylestown — photo 6"),
  ],
};
