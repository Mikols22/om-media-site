import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/18-seagull-drive-avalon";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/18-seagull-drive-avalon/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/18-seagull-drive-avalon.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "18-seagull-drive-avalon",
  title: "18 Seagull Drive, Avalon",
  description:
    "18 Seagull Drive in Avalon — listing photography for Nicholas Giuffre, April 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-26",
      source: { system: "hdphotohub", siteId: 556786 },
    },
  ],

  address: "18 Seagull Drive, Avalon, NJ",
  locality: "Avalon, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nicholas Giuffre",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Nicholas Giuffre's listing in April 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "18 Seagull Drive, Avalon — photo 1"),
    image("main", "02-photo-02.jpg", "18 Seagull Drive, Avalon — photo 2"),
    image("main", "03-photo-03.jpg", "18 Seagull Drive, Avalon — photo 3"),
    image("main", "04-photo-04.jpg", "18 Seagull Drive, Avalon — photo 4"),
  ],
};
