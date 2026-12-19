import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5908-shetland-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5908-shetland-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5908-shetland-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5908-shetland-dr-doylestown",
  title: "5908 Shetland Dr, Doylestown",
  description:
    "A colonial in Doylestown on a big lot — a family room with a brick fireplace, a screened porch, and a bonus room over the garage.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-02-12",
      source: { system: "hdphotohub", siteId: 1904812 },
    },
  ],

  address: "5908 Shetland Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed in snow, which suits a traditional colonial. Inside, a big kitchen opens to a family room with a brick fireplace, a screened porch looks out over the yard, and there is a bonus room over the garage.",
  ],

  images: [
    image("main", "01-front.jpg", "The house in the snow"),
    image("main", "02-dining.jpg", "The dining room"),
    image("main", "03-study.jpg", "The study in blue"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-family-room.jpg", "The family room and brick fireplace"),
    image("main", "06-porch.jpg", "The screened porch"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-bonus-room.jpg", "The bonus room over the garage"),
    image("main", "09-yard.jpg", "The back yard in snow"),
  ],
};
