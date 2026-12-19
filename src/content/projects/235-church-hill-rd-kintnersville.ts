import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/235-church-hill-rd-kintnersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/235-church-hill-rd-kintnersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/235-church-hill-rd-kintnersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "235-church-hill-rd-kintnersville",
  title: "235 Church Hill Rd, Kintnersville",
  description:
    "235 Church Hill Rd in Kintnersville — listing photography for Dana Lansing, May 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-30",
      source: { system: "hdphotohub", siteId: 595078 },
    },
  ],

  address: "235 Church Hill Rd, Kintnersville, PA",
  locality: "Kintnersville, PA",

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
    image("main", "01-photo-01.jpg", "235 Church Hill Rd, Kintnersville — photo 1"),
    image("main", "02-photo-02.jpg", "235 Church Hill Rd, Kintnersville — photo 2"),
    image("main", "03-photo-03.jpg", "235 Church Hill Rd, Kintnersville — photo 3"),
    image("main", "04-photo-04.jpg", "235 Church Hill Rd, Kintnersville — photo 4"),
    image("main", "05-photo-05.jpg", "235 Church Hill Rd, Kintnersville — photo 5"),
    image("main", "06-photo-06.jpg", "235 Church Hill Rd, Kintnersville — photo 6"),
    image("main", "07-photo-07.jpg", "235 Church Hill Rd, Kintnersville — photo 7"),
    image("main", "08-photo-08.jpg", "235 Church Hill Rd, Kintnersville — photo 8"),
  ],
};
