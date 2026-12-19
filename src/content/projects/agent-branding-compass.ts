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
    "Personal-branding portraits for a Compass agent, shot inside a contemporary listing in New Hope.",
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
    "Rather than a studio, these portraits use a striking home as the set — the floating stair, the stone fireplace wall and the big windows.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Agent Branding — Compass — photo 1"),
    image("main", "02-photo-02.jpg", "Agent Branding — Compass — photo 2"),
    image("main", "03-photo-03.jpg", "Agent Branding — Compass — photo 3"),
    image("main", "04-photo-04.jpg", "Agent Branding — Compass — photo 4"),
    image("main", "05-photo-05.jpg", "Agent Branding — Compass — photo 5"),
    image("main", "06-photo-06.jpg", "Agent Branding — Compass — photo 6"),
  ],
};
