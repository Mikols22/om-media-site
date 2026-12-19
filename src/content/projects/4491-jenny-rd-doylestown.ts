import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4491-jenny-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4491-jenny-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4491-jenny-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4491-jenny-rd-doylestown",
  title: "4491 Jenny Rd, Doylestown",
  description:
    "4491 Jenny Rd in Doylestown — listing photography for Jeff Lavine, November 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-09",
      source: { system: "hdphotohub", siteId: 787875 },
    },
  ],

  address: "4491 Jenny Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jeff Lavine's listing in November 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "4491 Jenny Rd, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "4491 Jenny Rd, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "4491 Jenny Rd, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "4491 Jenny Rd, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "4491 Jenny Rd, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "4491 Jenny Rd, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "4491 Jenny Rd, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "4491 Jenny Rd, Doylestown — photo 8"),
  ],
};
