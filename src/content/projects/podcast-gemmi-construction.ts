import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/podcast-gemmi-construction";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/podcast-gemmi-construction/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/podcast-gemmi-construction.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "podcast-gemmi-construction",
  title: "Podcast Recording — Gemmi Construction",
  description:
    "Behind-the-scenes photography of a Gemmi Construction podcast recording at OM Media’s studio in Doylestown, PA.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2025",
      date: "2025-12-09",
      source: { system: "hdphotohub", siteId: 2696994 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Podcast production", "Photography"],

  credits: [
    {
      name: "Gemmi Construction",
      role: "Client",
    },
  ],

  intro: [
    "OM Media recorded and photographed this podcast episode with Gemmi Construction in December 2025.",
    "Warm studio lighting and a wood-slat set make the conversation feel relaxed and personal.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Podcast host and guest seated in the studio"),
    image("main", "02-photo-02.jpg", "Two guests laughing on the podcast set"),
    image("main", "03-photo-03.jpg", "Guest speaking on camera"),
    image("main", "04-photo-04.jpg", "Wide view of the podcast set"),
    image("main", "05-photo-05.jpg", "Guest at the microphone with warm lighting"),
    image("main", "06-photo-06.jpg", "Podcast chair and studio details"),
  ],
};
