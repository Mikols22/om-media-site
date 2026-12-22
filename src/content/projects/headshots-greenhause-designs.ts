import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/headshots-greenhause-designs";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/headshots-greenhause-designs/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/headshots-greenhause-designs.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "headshots-greenhause-designs",
  title: "Team Headshots — Greenhause Designs",
  description:
    "Headshot photography for the Greenhause Designs team in Doylestown, PA, shot against the studio's timber backdrop and on white by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-05",
      source: { system: "hdphotohub", siteId: 1498999 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["headshots"],
  services: ["Headshots", "Portrait photography"],

  credits: [
    {
      name: "Greenhause Designs",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed headshots for Greenhause Designs in June 2024.",
    "The set includes warm, smiling portraits against a vertical timber backdrop and clean versions on white.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Smiling headshot against a vertical timber backdrop"),
    image("main", "02-photo-02.jpg", "Smiling headshot with a timber backdrop"),
    image("main", "03-photo-03.jpg", "Headshot in a light shirt against timber slats"),
    image("main", "04-photo-04.jpg", "Smiling headshot on a white background"),
  ],
};
