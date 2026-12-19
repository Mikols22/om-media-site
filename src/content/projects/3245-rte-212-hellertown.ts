import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3245-rte-212-hellertown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3245-rte-212-hellertown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3245-rte-212-hellertown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3245-rte-212-hellertown",
  title: "3245 Rte 212, Hellertown",
  description:
    "3245 Rte 212 in Hellertown — listing photography for Beth Danese, April 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-16",
      source: { system: "hdphotohub", siteId: 929818 },
    },
  ],

  address: "3245 Rte 212, Hellertown, PA",
  locality: "Hellertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Beth Danese's listing in April 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "3245 Rte 212, Hellertown — photo 1"),
    image("main", "02-photo-02.jpg", "3245 Rte 212, Hellertown — photo 2"),
    image("main", "03-photo-03.jpg", "3245 Rte 212, Hellertown — photo 3"),
    image("main", "04-photo-04.jpg", "3245 Rte 212, Hellertown — photo 4"),
    image("main", "05-photo-05.jpg", "3245 Rte 212, Hellertown — photo 5"),
    image("main", "06-photo-06.jpg", "3245 Rte 212, Hellertown — photo 6"),
    image("main", "07-photo-07.jpg", "3245 Rte 212, Hellertown — photo 7"),
    image("main", "08-photo-08.jpg", "3245 Rte 212, Hellertown — photo 8"),
  ],
};
