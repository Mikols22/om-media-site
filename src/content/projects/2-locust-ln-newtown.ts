import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2-locust-ln-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2-locust-ln-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2-locust-ln-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2-locust-ln-newtown",
  title: "2 Locust Ln, Newtown",
  description:
    "A townhouse in Newtown with a vaulted living room, a cherry kitchen, and access to community courts and play areas.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-11-04",
      source: { system: "hdphotohub", siteId: 1819099 },
    },
  ],

  address: "2 Locust Ln, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An easy-living townhouse shown empty and bright: a vaulted living room with a fireplace, a cherry kitchen, a renovated bath, and the community's courts and open space behind.",
  ],

  images: [
    image("main", "01-front.jpg", "The townhouse in autumn"),
    image("main", "02-foyer.jpg", "The foyer"),
    image("main", "03-dining.jpg", "The dining room"),
    image("main", "04-living-room.jpg", "The living room and fireplace"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-bath.jpg", "The primary bath"),
    image("main", "08-community.jpg", "The community grounds"),
  ],
};
