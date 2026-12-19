import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shopping-centre-fairless-hills-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shopping-centre-fairless-hills-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shopping-centre-fairless-hills-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "shopping-centre-fairless-hills-larken",
  title: "A Shopping Centre — Fairless Hills",
  description:
    "A shopping centre in Fairless Hills by Larken Associates, at ground level and from the air.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-17",
      source: { system: "hdphotohub", siteId: 1151978 },
    },
  ],

  locality: "Fairless Hills, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "The storefronts and lot photographed in clear light for leasing brochures.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Shopping Centre — Fairless Hills — photo 1"),
    image("main", "02-photo-02.jpg", "A Shopping Centre — Fairless Hills — photo 2"),
    image("main", "03-photo-03.jpg", "A Shopping Centre — Fairless Hills — photo 3"),
    image("main", "04-photo-04.jpg", "A Shopping Centre — Fairless Hills — photo 4"),
    image("main", "05-photo-05.jpg", "A Shopping Centre — Fairless Hills — photo 5"),
    image("main", "06-photo-06.jpg", "A Shopping Centre — Fairless Hills — photo 6"),
    image("main", "07-photo-07.jpg", "A Shopping Centre — Fairless Hills — photo 7"),
    image("main", "08-photo-08.jpg", "A Shopping Centre — Fairless Hills — photo 8"),
  ],
};
