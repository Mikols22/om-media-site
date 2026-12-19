import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2302-april-dr-jamison";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2302-april-dr-jamison/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2302-april-dr-jamison.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2302-april-dr-jamison",
  title: "2302 April Dr, Jamison",
  description:
    "2302 April Dr in Jamison — listing photography for Lisa Povlow, October 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-05",
      source: { system: "hdphotohub", siteId: 1755455 },
    },
  ],

  address: "2302 April Dr, Jamison, PA",
  locality: "Jamison, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Lisa Povlow's listing in October 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2302 April Dr, Jamison — photo 1"),
    image("main", "02-photo-02.jpg", "2302 April Dr, Jamison — photo 2"),
    image("main", "03-photo-03.jpg", "2302 April Dr, Jamison — photo 3"),
    image("main", "04-photo-04.jpg", "2302 April Dr, Jamison — photo 4"),
    image("main", "05-photo-05.jpg", "2302 April Dr, Jamison — photo 5"),
    image("main", "06-photo-06.jpg", "2302 April Dr, Jamison — photo 6"),
    image("main", "07-photo-07.jpg", "2302 April Dr, Jamison — photo 7"),
    image("main", "08-photo-08.jpg", "2302 April Dr, Jamison — photo 8"),
  ],
};
