import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4854-e-blossom-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4854-e-blossom-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4854-e-blossom-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4854-e-blossom-dr-doylestown",
  title: "4854 E Blossom Dr, Doylestown",
  description:
    "4854 E Blossom Dr in Doylestown — listing photography for Sarah Peters, June 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-28",
      source: { system: "hdphotohub", siteId: 634192 },
    },
  ],

  address: "4854 E Blossom Dr, Doylestown, PA",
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
    "Photographed for Sarah Peters's listing in June 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "4854 E Blossom Dr, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "4854 E Blossom Dr, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "4854 E Blossom Dr, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "4854 E Blossom Dr, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "4854 E Blossom Dr, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "4854 E Blossom Dr, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "4854 E Blossom Dr, Doylestown — photo 7"),
  ],
};
