import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/26-lehigh-dr-richboro";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/26-lehigh-dr-richboro/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/26-lehigh-dr-richboro.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "26-lehigh-dr-richboro",
  title: "26 Lehigh Dr, Richboro",
  description:
    "26 Lehigh Dr in Richboro — listing photography for Mary Mazza, February 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-26",
      source: { system: "hdphotohub", siteId: 1311957 },
    },
  ],

  address: "26 Lehigh Dr, Richboro, PA",
  locality: "Richboro, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mary Mazza",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Mary Mazza's listing in February 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "26 Lehigh Dr, Richboro — photo 1"),
    image("main", "02-photo-02.jpg", "26 Lehigh Dr, Richboro — photo 2"),
    image("main", "03-photo-03.jpg", "26 Lehigh Dr, Richboro — photo 3"),
    image("main", "04-photo-04.jpg", "26 Lehigh Dr, Richboro — photo 4"),
    image("main", "05-photo-05.jpg", "26 Lehigh Dr, Richboro — photo 5"),
    image("main", "06-photo-06.jpg", "26 Lehigh Dr, Richboro — photo 6"),
    image("main", "07-photo-07.jpg", "26 Lehigh Dr, Richboro — photo 7"),
    image("main", "08-photo-08.jpg", "26 Lehigh Dr, Richboro — photo 8"),
  ],
};
