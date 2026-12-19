import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1805-york-rd-hartsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1805-york-rd-hartsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1805-york-rd-hartsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1805-york-rd-hartsville",
  title: "1805 York Rd., Hartsville",
  description:
    "1805 York Rd. in Hartsville — listing photography for Sky Kiziltug, April 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-04",
      source: { system: "hdphotohub", siteId: 528463 },
    },
  ],

  address: "1805 York Rd., Hartsville, PA",
  locality: "Hartsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sky Kiziltug",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Sky Kiziltug's listing in April 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1805 York Rd., Hartsville — photo 1"),
    image("main", "02-photo-02.jpg", "1805 York Rd., Hartsville — photo 2"),
    image("main", "03-photo-03.jpg", "1805 York Rd., Hartsville — photo 3"),
    image("main", "04-photo-04.jpg", "1805 York Rd., Hartsville — photo 4"),
    image("main", "05-photo-05.jpg", "1805 York Rd., Hartsville — photo 5"),
    image("main", "06-photo-06.jpg", "1805 York Rd., Hartsville — photo 6"),
    image("main", "07-photo-07.jpg", "1805 York Rd., Hartsville — photo 7"),
    image("main", "08-photo-08.jpg", "1805 York Rd., Hartsville — photo 8"),
  ],
};
