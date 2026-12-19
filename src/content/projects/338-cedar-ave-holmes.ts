import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/338-cedar-ave-holmes";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/338-cedar-ave-holmes/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/338-cedar-ave-holmes.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "338-cedar-ave-holmes",
  title: "338 Cedar Ave, Holmes",
  description:
    "338 Cedar Ave in Holmes — listing photography for Juliana Martell, September 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-08",
      source: { system: "hdphotohub", siteId: 745861 },
    },
  ],

  address: "338 Cedar Ave, Holmes, PA",
  locality: "Holmes, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Juliana Martell's listing in September 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "338 Cedar Ave, Holmes — photo 1"),
    image("main", "02-photo-02.jpg", "338 Cedar Ave, Holmes — photo 2"),
    image("main", "03-photo-03.jpg", "338 Cedar Ave, Holmes — photo 3"),
    image("main", "04-photo-04.jpg", "338 Cedar Ave, Holmes — photo 4"),
    image("main", "05-photo-05.jpg", "338 Cedar Ave, Holmes — photo 5"),
    image("main", "06-photo-06.jpg", "338 Cedar Ave, Holmes — photo 6"),
    image("main", "07-photo-07.jpg", "338 Cedar Ave, Holmes — photo 7"),
    image("main", "08-photo-08.jpg", "338 Cedar Ave, Holmes — photo 8"),
  ],
};
