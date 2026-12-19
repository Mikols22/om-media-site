import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2401-lower-state-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2401-lower-state-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2401-lower-state-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2401-lower-state-rd-doylestown",
  title: "2401 Lower State Rd, Doylestown",
  description:
    "2401 Lower State Rd in Doylestown — listing photography for Jeff Lavine, September 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-13",
      source: { system: "hdphotohub", siteId: 1129966 },
    },
  ],

  address: "2401 Lower State Rd, Doylestown, PA",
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
    "Photographed for Jeff Lavine's listing in September 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2401 Lower State Rd, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "2401 Lower State Rd, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "2401 Lower State Rd, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "2401 Lower State Rd, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "2401 Lower State Rd, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "2401 Lower State Rd, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "2401 Lower State Rd, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "2401 Lower State Rd, Doylestown — photo 8"),
  ],
};
