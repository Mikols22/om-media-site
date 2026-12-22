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
    "Professional headshot photography for National Floor Covering Company in Doylestown, PA, shot on a timber backdrop and clean white background by OM Media.",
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
    "OM Media photographed headshots for National Floor Covering Company in November 2024.",
    "The set includes warm, approachable portraits on a vertical timber backdrop and crisp versions on white.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Smiling headshot in a navy shirt against a dark timber backdrop"),
    image("main", "02-photo-02.jpg", "Headshot in a navy shirt in front of vertical wood slats"),
    image("main", "03-photo-03.jpg", "Headshot in a navy shirt on a white background"),
    image("main", "04-photo-04.jpg", "Wide headshot in a navy shirt on a clean white background"),
  ],
};
