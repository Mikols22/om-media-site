import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2105-keystone-dr-hatfield";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2105-keystone-dr-hatfield/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2105-keystone-dr-hatfield.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2105-keystone-dr-hatfield",
  title: "2105 Keystone Dr, Hatfield",
  description:
    "2105 Keystone Dr in Hatfield — listing photography for Ali Jankowski, February 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-12",
      source: { system: "hdphotohub", siteId: 1288784 },
    },
  ],

  address: "2105 Keystone Dr, Hatfield, PA",
  locality: "Hatfield, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ali Jankowski's listing in February 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2105 Keystone Dr, Hatfield — photo 1"),
    image("main", "02-photo-02.jpg", "2105 Keystone Dr, Hatfield — photo 2"),
    image("main", "03-photo-03.jpg", "2105 Keystone Dr, Hatfield — photo 3"),
    image("main", "04-photo-04.jpg", "2105 Keystone Dr, Hatfield — photo 4"),
    image("main", "05-photo-05.jpg", "2105 Keystone Dr, Hatfield — photo 5"),
    image("main", "06-photo-06.jpg", "2105 Keystone Dr, Hatfield — photo 6"),
    image("main", "07-photo-07.jpg", "2105 Keystone Dr, Hatfield — photo 7"),
    image("main", "08-photo-08.jpg", "2105 Keystone Dr, Hatfield — photo 8"),
  ],
};
