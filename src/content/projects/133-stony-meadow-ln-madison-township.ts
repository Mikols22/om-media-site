import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/133-stony-meadow-ln-madison-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/133-stony-meadow-ln-madison-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/133-stony-meadow-ln-madison-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "133-stony-meadow-ln-madison-township",
  title: "133 Stony Meadow Ln, Madison Township",
  description:
    "133 Stony Meadow Ln in Madison Township — listing photography for Bernadette Rabel, May 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-16",
      source: { system: "hdphotohub", siteId: 1479217 },
    },
  ],

  address: "133 Stony Meadow Ln, Madison Township, PA",
  locality: "Madison Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Bernadette Rabel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Bernadette Rabel's listing in May 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "133 Stony Meadow Ln, Madison Township — photo 1"),
    image("main", "02-photo-02.jpg", "133 Stony Meadow Ln, Madison Township — photo 2"),
    image("main", "03-photo-03.jpg", "133 Stony Meadow Ln, Madison Township — photo 3"),
    image("main", "04-photo-04.jpg", "133 Stony Meadow Ln, Madison Township — photo 4"),
    image("main", "05-photo-05.jpg", "133 Stony Meadow Ln, Madison Township — photo 5"),
    image("main", "06-photo-06.jpg", "133 Stony Meadow Ln, Madison Township — photo 6"),
    image("main", "07-photo-07.jpg", "133 Stony Meadow Ln, Madison Township — photo 7"),
    image("main", "08-photo-08.jpg", "133 Stony Meadow Ln, Madison Township — photo 8"),
  ],
};
