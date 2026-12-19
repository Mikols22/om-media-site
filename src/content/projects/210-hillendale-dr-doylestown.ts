import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/210-hillendale-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/210-hillendale-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/210-hillendale-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "210-hillendale-dr-doylestown",
  title: "210 Hillendale Dr, Doylestown",
  description:
    "210 Hillendale Dr in Doylestown — listing photography for Lisa Povlow, May 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-04",
      source: { system: "hdphotohub", siteId: 928056 },
    },
  ],

  address: "210 Hillendale Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Lisa Povlow's listing in May 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "210 Hillendale Dr, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "210 Hillendale Dr, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "210 Hillendale Dr, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "210 Hillendale Dr, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "210 Hillendale Dr, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "210 Hillendale Dr, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "210 Hillendale Dr, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "210 Hillendale Dr, Doylestown — photo 8"),
  ],
};
