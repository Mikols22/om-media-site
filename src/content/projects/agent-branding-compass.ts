import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/agent-branding-compass";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/agent-branding-compass/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/agent-branding-compass.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "agent-branding-compass",
  title: "Agent Branding — Compass",
  description:
    "Personal-branding portraits for a Compass real estate agent, photographed by OM Media inside a contemporary listing and on location in New Hope, PA.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-20",
      source: { system: "hdphotohub", siteId: 1143409 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["lifestyle", "real-estate"],
  services: ["Lifestyle photography", "Portrait photography"],

  credits: [
    {
      name: "Compass",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed these agent branding portraits for Compass in September 2023.",
    "The photos show the agent in a bright contemporary interior with bold abstract art, in a yellow blazer, in a colourful dress among stone walls and gardens, and on a balcony overlooking green treetops.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Full-length portrait in black by a white staircase"),
    image("main", "02-photo-02.jpg", "Portrait in a yellow blazer in front of colourful abstract art"),
    image("main", "03-photo-03.jpg", "Agent walking past a stone wall in a colourful dress"),
    image("main", "04-photo-04.jpg", "Agent seated outdoors in a colourful dress, smiling"),
    image("main", "05-photo-05.jpg", "Agent on a balcony in a white shirt overlooking trees"),
    image("main", "06-photo-06.jpg", "Agent seated at a desk in front of blue abstract art"),
  ],
};
