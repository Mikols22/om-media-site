import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shopping-centre-washington-township-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shopping-centre-washington-township-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shopping-centre-washington-township-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "shopping-centre-washington-township-larken",
  title: "A Shopping Centre — Washington Township",
  description:
    "A shopping centre in Washington Township by Larken Associates — the storefronts, parking and the wider corridor from the air.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-03",
      source: { system: "hdphotohub", siteId: 773312 },
    },
  ],

  locality: "Washington Township, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "Retail leasing photography: the tenants, the lot and how the centre sits on the main road.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Shopping Centre — Washington Township — photo 1"),
    image("main", "02-photo-02.jpg", "A Shopping Centre — Washington Township — photo 2"),
    image("main", "03-photo-03.jpg", "A Shopping Centre — Washington Township — photo 3"),
    image("main", "04-photo-04.jpg", "A Shopping Centre — Washington Township — photo 4"),
    image("main", "05-photo-05.jpg", "A Shopping Centre — Washington Township — photo 5"),
    image("main", "06-photo-06.jpg", "A Shopping Centre — Washington Township — photo 6"),
    image("main", "07-photo-07.jpg", "A Shopping Centre — Washington Township — photo 7"),
    image("main", "08-photo-08.jpg", "A Shopping Centre — Washington Township — photo 8"),
  ],
};
