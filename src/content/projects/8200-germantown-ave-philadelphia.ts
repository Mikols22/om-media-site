import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8200-germantown-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8200-germantown-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8200-germantown-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8200-germantown-ave-philadelphia",
  title: "8200 Germantown Ave, Philadelphia",
  description:
    "A penthouse in Chestnut Hill sold as a shell — windows on three sides, a private roof terrace, and the treetops all round.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-05-27",
      source: { system: "hdphotohub", siteId: 2238679 },
    },
  ],

  address: "8200 Germantown Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Melissa Klick",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An unusual listing: a penthouse sold before fit-out, so the photographs show the raw space, the windows on three sides and the private roof terrace, and the aerials show where it sits above Germantown Avenue. The virtually staged frames in this set are left out; these are the space as it was.",
  ],

  images: [
    image("main", "01-lobby.jpg", "The building lobby"),
    image("main", "02-raw-space.jpg", "The penthouse shell with windows on three sides"),
    image("main", "03-windows.jpg", "Floor-to-ceiling windows over the trees"),
    image("main", "04-corner.jpg", "The corner of the penthouse"),
    image("main", "05-terrace.jpg", "The rooftop terrace"),
    image("main", "06-terrace-edge.jpg", "The terrace and its glass rail"),
    image("main", "07-aerial.jpg", "The building from the air"),
    image("main", "08-roof.jpg", "The building and its roof terrace"),
  ],
};
