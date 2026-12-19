import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/135-saddlebrook-dr-dublin";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/135-saddlebrook-dr-dublin/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/135-saddlebrook-dr-dublin.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "135-saddlebrook-dr-dublin",
  title: "135 Saddlebrook Dr, Dublin",
  description:
    "135 Saddlebrook Dr in Dublin — listing photography for Robyn O'Hara, July 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-28",
      source: { system: "hdphotohub", siteId: 668679 },
    },
  ],

  address: "135 Saddlebrook Dr, Dublin, PA",
  locality: "Dublin, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Robyn O'Hara's listing in July 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "135 Saddlebrook Dr, Dublin — photo 1"),
    image("main", "02-photo-02.jpg", "135 Saddlebrook Dr, Dublin — photo 2"),
    image("main", "03-photo-03.jpg", "135 Saddlebrook Dr, Dublin — photo 3"),
    image("main", "04-photo-04.jpg", "135 Saddlebrook Dr, Dublin — photo 4"),
    image("main", "05-photo-05.jpg", "135 Saddlebrook Dr, Dublin — photo 5"),
    image("main", "06-photo-06.jpg", "135 Saddlebrook Dr, Dublin — photo 6"),
    image("main", "07-photo-07.jpg", "135 Saddlebrook Dr, Dublin — photo 7"),
    image("main", "08-photo-08.jpg", "135 Saddlebrook Dr, Dublin — photo 8"),
  ],
};
