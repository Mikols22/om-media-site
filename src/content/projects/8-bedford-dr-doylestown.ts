import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8-bedford-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8-bedford-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8-bedford-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8-bedford-dr-doylestown",
  title: "8 Bedford Dr, Doylestown",
  description:
    "8 Bedford Dr in Doylestown — listing photography for Dana Lansing, May 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-17",
      source: { system: "hdphotohub", siteId: 579724 },
    },
  ],

  address: "8 Bedford Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Dana Lansing's listing in May 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "8 Bedford Dr, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "8 Bedford Dr, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "8 Bedford Dr, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "8 Bedford Dr, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "8 Bedford Dr, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "8 Bedford Dr, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "8 Bedford Dr, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "8 Bedford Dr, Doylestown — photo 8"),
  ],
};
