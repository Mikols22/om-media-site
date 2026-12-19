import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/205-wecks-pond-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/205-wecks-pond-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/205-wecks-pond-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "205-wecks-pond-rd-new-hope",
  title: "205 Wecks Pond Rd, New Hope",
  description:
    "A stone and stucco estate in the woods of New Hope — a library, a lower-level billiards room, a terraced pool and a timber pool pavilion.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-05-12",
      source: { system: "hdphotohub", siteId: 957124 },
    },
  ],

  address: "205 Wecks Pond Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big house deep in the trees, with a fountain court at the front and a terraced pool garden at the back finished by a timber-roofed pool pavilion. Inside, a two-storey foyer, a cherry-panelled library and a lower level with billiards and a bar.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The estate in the woods from the air"),
    image("main", "02-pool-aerial.jpg", "The pool and house from above"),
    image("main", "03-fountain.jpg", "The front fountain court"),
    image("main", "04-foyer.jpg", "The two-storey foyer"),
    image("main", "05-library.jpg", "The library"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-billiards.jpg", "The lower-level billiards room"),
    image("main", "09-pool-house.jpg", "The pool house"),
    image("main", "10-pavilion.jpg", "Inside the pool pavilion"),
  ],
};
