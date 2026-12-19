import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/headshots-national-floor-covering";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/headshots-national-floor-covering/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/headshots-national-floor-covering.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "headshots-national-floor-covering",
  title: "Headshots — National Floor Covering Company",
  description:
    "Studio headshots for National Floor Covering Company, shot on a timber backdrop.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2024",
      date: "2024-11-29",
      source: { system: "hdphotohub", siteId: 1856522 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["headshots", "commercial"],
  services: ["Headshots", "Portrait photography"],

  credits: [
    {
      name: "National Floor Covering Company",
      role: "Client",
    },
  ],

  intro: [
    "Relaxed, smiling portraits made against the studio's timber backdrop for the company's website and sales materials.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Headshots — National Floor Covering Company — photo 1"),
    image("main", "02-photo-02.jpg", "Headshots — National Floor Covering Company — photo 2"),
    image("main", "03-photo-03.jpg", "Headshots — National Floor Covering Company — photo 3"),
    image("main", "04-photo-04.jpg", "Headshots — National Floor Covering Company — photo 4"),
  ],
};
