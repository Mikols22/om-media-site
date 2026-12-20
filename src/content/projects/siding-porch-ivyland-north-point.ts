import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/siding-porch-ivyland-north-point";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/siding-porch-ivyland-north-point/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/siding-porch-ivyland-north-point.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "siding-porch-ivyland-north-point",
  title: "A Fresh Exterior and Porch — Ivyland",
  description:
    "Exterior photography of new siding and a restored wraparound porch on a Victorian home in Ivyland, PA by North Point Exteriors.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2025",
      date: "2025-09-08",
      source: { system: "hdphotohub", siteId: 2510574 },
    },
  ],

  locality: "Ivyland, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "North Point Exteriors",
      role: "Contractor",
    },
  ],

  intro: [
    "OM Media photographed this North Point Exteriors project in September 2025.",
    "Grey-blue siding, crisp white trim and a refreshed wraparound porch bring the Victorian back to life.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Victorian home with new siding and a wraparound porch"),
    image("main", "02-photo-02.jpg", "Porch view toward the street"),
    image("main", "03-photo-03.jpg", "Shingle siding detail by the windows"),
    image("main", "04-photo-04.jpg", "Aerial view of the home and yard"),
  ],
};
