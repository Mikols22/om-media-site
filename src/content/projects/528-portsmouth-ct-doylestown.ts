import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/528-portsmouth-ct-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/528-portsmouth-ct-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/528-portsmouth-ct-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "528-portsmouth-ct-doylestown",
  title: "528 Portsmouth Ct, Doylestown",
  description:
    "528 Portsmouth Ct in Doylestown — listing photography for Jeff Lavine, October 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-17",
      source: { system: "hdphotohub", siteId: 764070 },
    },
  ],

  address: "528 Portsmouth Ct, Doylestown, PA",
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
    "Photographed for Jeff Lavine's listing in October 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "528 Portsmouth Ct, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "528 Portsmouth Ct, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "528 Portsmouth Ct, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "528 Portsmouth Ct, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "528 Portsmouth Ct, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "528 Portsmouth Ct, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "528 Portsmouth Ct, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "528 Portsmouth Ct, Doylestown — photo 8"),
  ],
};
