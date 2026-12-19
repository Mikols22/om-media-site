import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/302-clifton-ave-collingdale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/302-clifton-ave-collingdale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/302-clifton-ave-collingdale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "302-clifton-ave-collingdale",
  title: "302 Clifton Ave, Collingdale",
  description:
    "302 Clifton Ave in Collingdale — listing photography for Juliana Martell, June 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-07",
      source: { system: "hdphotohub", siteId: 281170 },
    },
  ],

  address: "302 Clifton Ave, Collingdale, PA",
  locality: "Collingdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Juliana Martell's listing in June 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "302 Clifton Ave, Collingdale — photo 1"),
    image("main", "02-photo-02.jpg", "302 Clifton Ave, Collingdale — photo 2"),
    image("main", "03-photo-03.jpg", "302 Clifton Ave, Collingdale — photo 3"),
    image("main", "04-photo-04.jpg", "302 Clifton Ave, Collingdale — photo 4"),
    image("main", "05-photo-05.jpg", "302 Clifton Ave, Collingdale — photo 5"),
    image("main", "06-photo-06.jpg", "302 Clifton Ave, Collingdale — photo 6"),
    image("main", "07-photo-07.jpg", "302 Clifton Ave, Collingdale — photo 7"),
    image("main", "08-photo-08.jpg", "302 Clifton Ave, Collingdale — photo 8"),
  ],
};
