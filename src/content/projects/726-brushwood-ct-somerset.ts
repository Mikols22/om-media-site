import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/726-brushwood-ct-somerset";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/726-brushwood-ct-somerset/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/726-brushwood-ct-somerset.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmxdmnqej0003js08pt6ted8i. */
export const project: Project = {
  slug: "726-brushwood-ct-somerset",
  title: "726 Brushwood Ct, Somerset",
  description:
    "A bright townhouse in Somerset — open stairs, a white kitchen and light from both ends.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2026",
      date: "2026-12-13",
      source: { system: "crm", projectId: "cmxdmnqej0003js08pt6ted8i" },
    },
  ],

  address: "726 Brushwood Ct, Somerset, NJ",
  locality: "Somerset, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Tara DiBianca",
      role: "Listing Agent",
      company: "Coldwell Banker Hearthside",
    },
  ],

  intro: [
    "A straightforward listing done properly: level verticals, true whites and every room in the order a buyer walks it.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "726 Brushwood Ct, Somerset — photo 1"),
    image("main", "02-photo-02.jpg", "726 Brushwood Ct, Somerset — photo 2"),
    image("main", "03-photo-03.jpg", "726 Brushwood Ct, Somerset — photo 3"),
    image("main", "04-photo-04.jpg", "726 Brushwood Ct, Somerset — photo 4"),
    image("main", "05-photo-05.jpg", "726 Brushwood Ct, Somerset — photo 5"),
    image("main", "06-photo-06.jpg", "726 Brushwood Ct, Somerset — photo 6"),
    image("main", "07-photo-07.jpg", "726 Brushwood Ct, Somerset — photo 7"),
    image("main", "08-photo-08.jpg", "726 Brushwood Ct, Somerset — photo 8"),
    image("main", "09-photo-09.jpg", "726 Brushwood Ct, Somerset — photo 9"),
    image("main", "10-photo-10.jpg", "726 Brushwood Ct, Somerset — photo 10"),
  ],
};
