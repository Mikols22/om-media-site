import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/721-edgewood-rd-riegelsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/721-edgewood-rd-riegelsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/721-edgewood-rd-riegelsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "721-edgewood-rd-riegelsville",
  title: "721 Edgewood Rd, Riegelsville",
  description:
    "721 Edgewood Rd in Riegelsville — listing photography for Beth Danese, September 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-05",
      source: { system: "hdphotohub", siteId: 1122555 },
    },
  ],

  address: "721 Edgewood Rd, Riegelsville, PA",
  locality: "Riegelsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Beth Danese's listing in September 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "721 Edgewood Rd, Riegelsville — photo 1"),
    image("main", "02-photo-02.jpg", "721 Edgewood Rd, Riegelsville — photo 2"),
    image("main", "03-photo-03.jpg", "721 Edgewood Rd, Riegelsville — photo 3"),
    image("main", "04-photo-04.jpg", "721 Edgewood Rd, Riegelsville — photo 4"),
    image("main", "05-photo-05.jpg", "721 Edgewood Rd, Riegelsville — photo 5"),
    image("main", "06-photo-06.jpg", "721 Edgewood Rd, Riegelsville — photo 6"),
    image("main", "07-photo-07.jpg", "721 Edgewood Rd, Riegelsville — photo 7"),
    image("main", "08-photo-08.jpg", "721 Edgewood Rd, Riegelsville — photo 8"),
  ],
};
