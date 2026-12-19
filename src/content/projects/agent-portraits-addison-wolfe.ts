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
    "Personal-branding portraits for an Addison Wolfe Real Estate agent, in the studio and on location.",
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
    "A mix of a clean studio headshot and environmental portraits on a staircase at home, giving the agent pictures for every use from the sign rider to social media.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Agent Portraits — Addison Wolfe Real Estate — photo 1"),
    image("main", "02-photo-02.jpg", "Agent Portraits — Addison Wolfe Real Estate — photo 2"),
    image("main", "03-photo-03.jpg", "Agent Portraits — Addison Wolfe Real Estate — photo 3"),
    image("main", "04-photo-04.jpg", "Agent Portraits — Addison Wolfe Real Estate — photo 4"),
  ],
};
