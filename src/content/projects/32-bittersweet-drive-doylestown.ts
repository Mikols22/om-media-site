import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/32-bittersweet-drive-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/32-bittersweet-drive-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/32-bittersweet-drive-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "32-bittersweet-drive-doylestown",
  title: "32 Bittersweet Drive, Doylestown",
  description:
    "32 Bittersweet Drive in Doylestown — listing photography for Sarah Peters, June 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-06",
      source: { system: "hdphotohub", siteId: 1000485 },
    },
  ],

  address: "32 Bittersweet Drive, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Sarah Peters's listing in June 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "32 Bittersweet Drive, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "32 Bittersweet Drive, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "32 Bittersweet Drive, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "32 Bittersweet Drive, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "32 Bittersweet Drive, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "32 Bittersweet Drive, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "32 Bittersweet Drive, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "32 Bittersweet Drive, Doylestown — photo 8"),
  ],
};
