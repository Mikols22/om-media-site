import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/agent-portraits-addison-wolfe";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/agent-portraits-addison-wolfe/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/agent-portraits-addison-wolfe.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "agent-portraits-addison-wolfe",
  title: "Agent Portraits — Addison Wolfe Real Estate",
  description:
    "Personal-branding portraits for an Addison Wolfe Real Estate agent in New Hope, PA, photographed by OM Media in the studio and on location.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-19",
      source: { system: "hdphotohub", siteId: 1156279 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["headshots", "real-estate"],
  services: ["Headshots", "Portrait photography"],

  credits: [
    {
      name: "Addison Wolfe Real Estate",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed these agent portraits for Addison Wolfe Real Estate in October 2023.",
    "The photos include a smiling studio headshot on white, full-length portraits on a staircase in green and royal-blue blazers, and an outdoor portrait among greenery.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Smiling studio headshot of a blonde agent on a white background"),
    image("main", "02-photo-02.jpg", "Full-length portrait in a green blazer beside a white staircase"),
    image("main", "03-photo-03.jpg", "Portrait in a royal-blue blazer leaning on a staircase railing"),
    image("main", "04-photo-04.jpg", "Full-length outdoor portrait in black among leafy greenery"),
  ],
};
