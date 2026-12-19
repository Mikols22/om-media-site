import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/301-frogtown-rd-kintnersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/301-frogtown-rd-kintnersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/301-frogtown-rd-kintnersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "301-frogtown-rd-kintnersville",
  title: "301 Frogtown Rd, Kintnersville",
  description:
    "301 Frogtown Rd in Kintnersville — listing photography for Petrina Unger, June 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-29",
      source: { system: "hdphotohub", siteId: 305261 },
    },
  ],

  address: "301 Frogtown Rd, Kintnersville, PA",
  locality: "Kintnersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Petrina Unger",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Petrina Unger's listing in June 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "301 Frogtown Rd, Kintnersville — photo 1"),
    image("main", "02-photo-02.jpg", "301 Frogtown Rd, Kintnersville — photo 2"),
    image("main", "03-photo-03.jpg", "301 Frogtown Rd, Kintnersville — photo 3"),
    image("main", "04-photo-04.jpg", "301 Frogtown Rd, Kintnersville — photo 4"),
    image("main", "05-photo-05.jpg", "301 Frogtown Rd, Kintnersville — photo 5"),
    image("main", "06-photo-06.jpg", "301 Frogtown Rd, Kintnersville — photo 6"),
    image("main", "07-photo-07.jpg", "301 Frogtown Rd, Kintnersville — photo 7"),
    image("main", "08-photo-08.jpg", "301 Frogtown Rd, Kintnersville — photo 8"),
  ],
};
