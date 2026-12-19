import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/837-green-meadow-dr-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/837-green-meadow-dr-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/837-green-meadow-dr-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "837-green-meadow-dr-furlong",
  title: "837 Green Meadow Dr, Furlong",
  description:
    "837 Green Meadow Dr in Furlong — listing photography for Gina Spaziano, March 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-30",
      source: { system: "hdphotohub", siteId: 910842 },
    },
  ],

  address: "837 Green Meadow Dr, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Gina Spaziano's listing in March 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "837 Green Meadow Dr, Furlong — photo 1"),
    image("main", "02-photo-02.jpg", "837 Green Meadow Dr, Furlong — photo 2"),
    image("main", "03-photo-03.jpg", "837 Green Meadow Dr, Furlong — photo 3"),
    image("main", "04-photo-04.jpg", "837 Green Meadow Dr, Furlong — photo 4"),
    image("main", "05-photo-05.jpg", "837 Green Meadow Dr, Furlong — photo 5"),
    image("main", "06-photo-06.jpg", "837 Green Meadow Dr, Furlong — photo 6"),
    image("main", "07-photo-07.jpg", "837 Green Meadow Dr, Furlong — photo 7"),
    image("main", "08-photo-08.jpg", "837 Green Meadow Dr, Furlong — photo 8"),
  ],
};
