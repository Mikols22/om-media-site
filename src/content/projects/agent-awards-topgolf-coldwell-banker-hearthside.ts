import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/agent-awards-topgolf-coldwell-banker-hearthside";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/agent-awards-topgolf-coldwell-banker-hearthside/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/agent-awards-topgolf-coldwell-banker-hearthside.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "agent-awards-topgolf-coldwell-banker-hearthside",
  title: "Agent Awards at Topgolf — Coldwell Banker Hearthside",
  description:
    "An agent awards afternoon for Coldwell Banker Hearthside at Topgolf in King of Prussia — the room, the speeches and every award winner.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2024-05-13",
      source: { system: "hdphotohub", siteId: 1478228 },
    },
  ],

  locality: "King of Prussia, PA",

  industries: ["events"],
  services: ["Event photography"],

  credits: [
    {
      name: "Coldwell Banker Hearthside",
      role: "Client",
    },
  ],

  intro: [
    "Awards events produce one photograph that matters to each agent: themselves with their award. So every winner was photographed the same way in front of the brokerage's branding, ready to post, alongside the room, the speeches and the venue itself.",
  ],

  images: [
    image("main", "01-venue.jpg", "Topgolf King of Prussia from the air"),
    image("main", "02-range.jpg", "The range"),
    image("main", "03-welcome.jpg", "The welcome on stage"),
    image("main", "04-room.jpg", "The room during the awards"),
    image("main", "05-audience.jpg", "The full room"),
    image("main", "06-award.jpg", "An award presentation"),
    image("main", "07-winner.jpg", "An award winner"),
    image("main", "08-winner-2.jpg", "An award winner"),
  ],
};
