import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/agent-branding-kurfiss-sothebys";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/agent-branding-kurfiss-sothebys/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/agent-branding-kurfiss-sothebys.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "agent-branding-kurfiss-sothebys",
  title: "Agent Branding — Kurfiss Sotheby's",
  description:
    "Personal-branding portraits for Kurfiss Sotheby's agents — on the Delaware riverfront and in the woods.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-27",
      source: { system: "hdphotohub", siteId: 412060 },
    },
    {
      id: "s400185",
      label: "October 2021",
      date: "2021-10-24",
      source: { system: "hdphotohub", siteId: 400185 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["lifestyle", "real-estate"],
  services: ["Lifestyle photography", "Portrait photography"],

  credits: [
    {
      name: "Kurfiss Sotheby's International Realty",
      role: "Client",
    },
  ],

  intro: [
    "Real-estate agents sell themselves as much as the houses, so these sessions were made outdoors in places that feel like the area they work: the riverfront at New Hope and a wooded lane in autumn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Agent Branding — Kurfiss Sotheby's — photo 1"),
    image("main", "02-photo-02.jpg", "Agent Branding — Kurfiss Sotheby's — photo 2"),
    image("main", "03-photo-03.jpg", "Agent Branding — Kurfiss Sotheby's — photo 3"),
    image("main", "04-photo-04.jpg", "Agent Branding — Kurfiss Sotheby's — photo 4"),
    image("main", "05-photo-05.jpg", "Agent Branding — Kurfiss Sotheby's — photo 5"),
    image("s400185", "01-photo-01.jpg", "Agent Branding — Kurfiss Sotheby's — photo 1"),
    image("s400185", "02-photo-02.jpg", "Agent Branding — Kurfiss Sotheby's — photo 2"),
    image("s400185", "03-photo-03.jpg", "Agent Branding — Kurfiss Sotheby's — photo 3"),
    image("s400185", "04-photo-04.jpg", "Agent Branding — Kurfiss Sotheby's — photo 4"),
    image("s400185", "05-photo-05.jpg", "Agent Branding — Kurfiss Sotheby's — photo 5"),
  ],
};
