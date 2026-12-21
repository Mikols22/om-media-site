import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/headshots-laurie-dau-team";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/headshots-laurie-dau-team/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/headshots-laurie-dau-team.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "headshots-laurie-dau-team",
  title: "Team Portraits — Laurie Dau Team",
  description:
    "Professional team portraits of the Laurie Dau Team, photographed against a clean white backdrop in Doylestown, PA by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2025",
      date: "2025-06-09",
      source: { system: "hdphotohub", siteId: 2261350 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["headshots", "real-estate"],
  services: ["Headshots", "Portrait photography"],

  credits: [
    {
      name: "Laurie Dau Team",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed these team portraits for the Laurie Dau Team in June 2025.",
    "The set includes full-length group shots and individual portraits in polished business attire on a seamless white background.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Four team members standing together in business attire on a white background"),
    image("main", "02-photo-02.jpg", "Two team members posing side by side in dark business attire"),
    image("main", "03-photo-03.jpg", "Full-length individual portrait in a grey suit on a white background"),
    image("main", "04-photo-04.jpg", "Individual portrait in a black blazer on a white background"),
    image("main", "05-photo-05.jpg", "Group portrait of four team members with soft shadows on a white backdrop"),
  ],
};
