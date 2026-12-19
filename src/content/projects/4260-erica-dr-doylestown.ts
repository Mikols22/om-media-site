import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4260-erica-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4260-erica-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4260-erica-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4260-erica-dr-doylestown",
  title: "4260 Erica Dr, Doylestown",
  description:
    "4260 Erica Dr in Doylestown — listing photography for Jay Spaziano, February 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-20",
      source: { system: "hdphotohub", siteId: 210468 },
    },
  ],

  address: "4260 Erica Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jay Spaziano's listing in February 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "4260 Erica Dr, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "4260 Erica Dr, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "4260 Erica Dr, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "4260 Erica Dr, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "4260 Erica Dr, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "4260 Erica Dr, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "4260 Erica Dr, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "4260 Erica Dr, Doylestown — photo 8"),
  ],
};
