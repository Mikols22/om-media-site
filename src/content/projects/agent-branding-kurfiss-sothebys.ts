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
    "Personal-branding portraits of Kurfiss Sotheby's International Realty agents in New Hope, PA — on the Delaware riverfront, against stone walls and walking dogs through the woods — photographed by OM Media.",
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
    "OM Media photographed these branding portraits for Kurfiss Sotheby's agents in October 2021. The sessions mix polished riverfront headshots with relaxed outdoor scenes, walking dogs down a tree-lined path and posing beside a fieldstone barn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two agents smiling by the Delaware River"),
    image("main", "02-photo-02.jpg", "Two agents standing together outdoors"),
    image("main", "03-photo-03.jpg", "Agent seated on a bench against a stone wall"),
    image("main", "04-photo-04.jpg", "Agent in a blue blouse smiling outdoors"),
    image("main", "05-photo-05.jpg", "Close portrait of two agents in front of a white house"),
    image("s400185", "01-photo-01.jpg", "Agents walking dogs across a park"),
    image("s400185", "02-photo-02.jpg", "Black-and-white portrait of agents with their dogs on a path"),
    image("s400185", "03-photo-03.jpg", "Agents walking dogs along a tree-lined path"),
    image("s400185", "04-photo-04.jpg", "Agents leaning on a wooden fence"),
    image("s400185", "05-photo-05.jpg", "Agents with their dogs in front of a fieldstone wall"),
  ],
};
