import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6111-wismer-rd-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6111-wismer-rd-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6111-wismer-rd-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6111-wismer-rd-pipersville",
  title: "6111 Wismer Rd, Pipersville",
  description:
    "6111 Wismer Rd in Pipersville — listing photography for Mary Ellen O'Brien, May 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-10",
      source: { system: "hdphotohub", siteId: 1470792 },
    },
  ],

  address: "6111 Wismer Rd, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mary Ellen O'Brien",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Mary Ellen O'Brien's listing in May 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "6111 Wismer Rd, Pipersville — photo 1"),
    image("main", "02-photo-02.jpg", "6111 Wismer Rd, Pipersville — photo 2"),
    image("main", "03-photo-03.jpg", "6111 Wismer Rd, Pipersville — photo 3"),
    image("main", "04-photo-04.jpg", "6111 Wismer Rd, Pipersville — photo 4"),
    image("main", "05-photo-05.jpg", "6111 Wismer Rd, Pipersville — photo 5"),
    image("main", "06-photo-06.jpg", "6111 Wismer Rd, Pipersville — photo 6"),
    image("main", "07-photo-07.jpg", "6111 Wismer Rd, Pipersville — photo 7"),
    image("main", "08-photo-08.jpg", "6111 Wismer Rd, Pipersville — photo 8"),
  ],
};
