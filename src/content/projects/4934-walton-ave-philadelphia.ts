import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4934-walton-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4934-walton-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4934-walton-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4934-walton-ave-philadelphia",
  title: "4934 Walton Ave, Philadelphia",
  description:
    "4934 Walton Ave in Philadelphia — listing photography for Melanie Stecura, February 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-01",
      source: { system: "hdphotohub", siteId: 465123 },
    },
  ],

  address: "4934 Walton Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melanie Stecura",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Melanie Stecura's listing in February 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "4934 Walton Ave, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "4934 Walton Ave, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "4934 Walton Ave, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "4934 Walton Ave, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "4934 Walton Ave, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "4934 Walton Ave, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "4934 Walton Ave, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "4934 Walton Ave, Philadelphia — photo 8"),
  ],
};
