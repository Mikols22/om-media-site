import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6084-high-meadow-dr-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6084-high-meadow-dr-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6084-high-meadow-dr-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6084-high-meadow-dr-pipersville",
  title: "6084 High Meadow Dr, Pipersville",
  description:
    "6084 High Meadow Dr in Pipersville — listing photography for Clinton Polchan, December 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2023",
      date: "2023-12-13",
      source: { system: "hdphotohub", siteId: 1227622 },
    },
  ],

  address: "6084 High Meadow Dr, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Clinton Polchan's listing in December 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "6084 High Meadow Dr, Pipersville — photo 1"),
    image("main", "02-photo-02.jpg", "6084 High Meadow Dr, Pipersville — photo 2"),
    image("main", "03-photo-03.jpg", "6084 High Meadow Dr, Pipersville — photo 3"),
    image("main", "04-photo-04.jpg", "6084 High Meadow Dr, Pipersville — photo 4"),
    image("main", "05-photo-05.jpg", "6084 High Meadow Dr, Pipersville — photo 5"),
    image("main", "06-photo-06.jpg", "6084 High Meadow Dr, Pipersville — photo 6"),
    image("main", "07-photo-07.jpg", "6084 High Meadow Dr, Pipersville — photo 7"),
    image("main", "08-photo-08.jpg", "6084 High Meadow Dr, Pipersville — photo 8"),
  ],
};
