import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1345-clearview-dr-jamison";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1345-clearview-dr-jamison/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1345-clearview-dr-jamison.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1345-clearview-dr-jamison",
  title: "1345 Clearview Dr, Jamison",
  description:
    "1345 Clearview Dr in Jamison — listing photography for Laurie Dau, June 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-28",
      source: { system: "hdphotohub", siteId: 1029081 },
    },
  ],

  address: "1345 Clearview Dr, Jamison, PA",
  locality: "Jamison, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Laurie Dau",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Laurie Dau's listing in June 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1345 Clearview Dr, Jamison — photo 1"),
    image("main", "02-photo-02.jpg", "1345 Clearview Dr, Jamison — photo 2"),
    image("main", "03-photo-03.jpg", "1345 Clearview Dr, Jamison — photo 3"),
    image("main", "04-photo-04.jpg", "1345 Clearview Dr, Jamison — photo 4"),
    image("main", "05-photo-05.jpg", "1345 Clearview Dr, Jamison — photo 5"),
    image("main", "06-photo-06.jpg", "1345 Clearview Dr, Jamison — photo 6"),
    image("main", "07-photo-07.jpg", "1345 Clearview Dr, Jamison — photo 7"),
    image("main", "08-photo-08.jpg", "1345 Clearview Dr, Jamison — photo 8"),
  ],
};
