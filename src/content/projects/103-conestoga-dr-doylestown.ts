import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/103-conestoga-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/103-conestoga-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/103-conestoga-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "103-conestoga-dr-doylestown",
  title: "103 Conestoga Dr, Doylestown",
  description:
    "103 Conestoga Dr in Doylestown — listing photography for Clinton Polchan, August 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-02",
      source: { system: "hdphotohub", siteId: 333303 },
    },
  ],

  address: "103 Conestoga Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Clinton Polchan's listing in August 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "103 Conestoga Dr, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "103 Conestoga Dr, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "103 Conestoga Dr, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "103 Conestoga Dr, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "103 Conestoga Dr, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "103 Conestoga Dr, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "103 Conestoga Dr, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "103 Conestoga Dr, Doylestown — photo 8"),
  ],
};
