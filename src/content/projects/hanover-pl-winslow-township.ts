import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/hanover-pl-winslow-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/hanover-pl-winslow-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/hanover-pl-winslow-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "hanover-pl-winslow-township",
  title: "Hanover Pl, Winslow Township",
  description:
    "Hanover Pl in Winslow Township — listing photography for Juliana Martell, October 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-21",
      source: { system: "hdphotohub", siteId: 768457 },
    },
  ],

  address: "Hanover Pl, Winslow Township, NJ",
  locality: "Winslow Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Juliana Martell's listing in October 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Hanover Pl, Winslow Township — photo 1"),
    image("main", "02-photo-02.jpg", "Hanover Pl, Winslow Township — photo 2"),
    image("main", "03-photo-03.jpg", "Hanover Pl, Winslow Township — photo 3"),
    image("main", "04-photo-04.jpg", "Hanover Pl, Winslow Township — photo 4"),
    image("main", "05-photo-05.jpg", "Hanover Pl, Winslow Township — photo 5"),
    image("main", "06-photo-06.jpg", "Hanover Pl, Winslow Township — photo 6"),
    image("main", "07-photo-07.jpg", "Hanover Pl, Winslow Township — photo 7"),
    image("main", "08-photo-08.jpg", "Hanover Pl, Winslow Township — photo 8"),
  ],
};
