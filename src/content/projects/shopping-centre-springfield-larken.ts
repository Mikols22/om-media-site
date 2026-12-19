import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shopping-centre-springfield-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shopping-centre-springfield-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shopping-centre-springfield-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "shopping-centre-springfield-larken",
  title: "A Shopping Centre — Springfield",
  description:
    "A shopping centre and office building in Springfield, NJ, by Larken Associates.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-23",
      source: { system: "hdphotohub", siteId: 1152027 },
    },
  ],

  locality: "Springfield, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "Retail and office frontage, photographed for the leasing team.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Shopping Centre — Springfield — photo 1"),
    image("main", "02-photo-02.jpg", "A Shopping Centre — Springfield — photo 2"),
    image("main", "03-photo-03.jpg", "A Shopping Centre — Springfield — photo 3"),
    image("main", "04-photo-04.jpg", "A Shopping Centre — Springfield — photo 4"),
    image("main", "05-photo-05.jpg", "A Shopping Centre — Springfield — photo 5"),
    image("main", "06-photo-06.jpg", "A Shopping Centre — Springfield — photo 6"),
    image("main", "07-photo-07.jpg", "A Shopping Centre — Springfield — photo 7"),
    image("main", "08-photo-08.jpg", "A Shopping Centre — Springfield — photo 8"),
  ],
};
