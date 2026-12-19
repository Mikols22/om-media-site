import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shopping-center-allentown-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shopping-center-allentown-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shopping-center-allentown-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "shopping-center-allentown-larken",
  title: "Shopping Center — Allentown",
  description:
    "A shopping center in Allentown photographed for Larken Associates — the full frontage, the anchors, the pad sites and the parking from above.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2023-10-24",
      source: { system: "hdphotohub", siteId: 1152047 },
    },
  ],

  locality: "Allentown, PA",

  industries: ["commercial"],
  services: ["Commercial real estate photography", "Aerial photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "Retail leasing photography has to answer practical questions: how big the frontage is, who the anchors are, how much parking there is and how easy it is to get in. The aerials take care of the layout; the ground frames run the length of the storefronts so a prospective tenant can see the neighbours they would have.",
    "It was shot on a clear autumn morning with the lot busy but not full — empty reads as a centre in trouble, packed hides the building.",
  ],

  images: [
    image("main", "01-frontage.jpg", "The full frontage across the parking lot"),
    image("main", "02-anchors.jpg", "The grocery and office-supply anchors"),
    image("main", "03-entrance-arch.jpg", "The center's arched entrance feature"),
    image("main", "04-pad-building.jpg", "A pad building at the edge of the site"),
    image("main", "05-aerial-lot.jpg", "The parking field from above"),
    image("main", "06-drive-aisle.jpg", "The main drive aisle and its trees"),
    image("main", "07-grocery.jpg", "The grocery anchor"),
    image("main", "08-storefronts.jpg", "A run of smaller storefronts"),
    image("main", "09-storefronts-2.jpg", "Restaurants and services along the frontage"),
    image("main", "10-cinema.jpg", "The cinema at the end of the site"),
  ],
};
