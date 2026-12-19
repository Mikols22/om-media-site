import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/111-winstead-dr-westampton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/111-winstead-dr-westampton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/111-winstead-dr-westampton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "111-winstead-dr-westampton",
  title: "111 Winstead Dr, Westampton",
  description:
    "111 Winstead Dr in Westampton — listing photography for Tara DiBianca-Coldwell Banker Hearthside, August 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-13",
      source: { system: "hdphotohub", siteId: 1643080 },
    },
  ],

  address: "111 Winstead Dr, Westampton, NJ",
  locality: "Westampton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Tara DiBianca-Coldwell Banker Hearthside",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Tara DiBianca-Coldwell Banker Hearthside's listing in August 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "111 Winstead Dr, Westampton — photo 1"),
    image("main", "02-photo-02.jpg", "111 Winstead Dr, Westampton — photo 2"),
    image("main", "03-photo-03.jpg", "111 Winstead Dr, Westampton — photo 3"),
    image("main", "04-photo-04.jpg", "111 Winstead Dr, Westampton — photo 4"),
    image("main", "05-photo-05.jpg", "111 Winstead Dr, Westampton — photo 5"),
    image("main", "06-photo-06.jpg", "111 Winstead Dr, Westampton — photo 6"),
    image("main", "07-photo-07.jpg", "111 Winstead Dr, Westampton — photo 7"),
    image("main", "08-photo-08.jpg", "111 Winstead Dr, Westampton — photo 8"),
  ],
};
