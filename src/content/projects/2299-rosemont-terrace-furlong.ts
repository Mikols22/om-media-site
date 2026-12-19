import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2299-rosemont-terrace-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2299-rosemont-terrace-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2299-rosemont-terrace-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2299-rosemont-terrace-furlong",
  title: "2299 Rosemont Terrace, Furlong",
  description:
    "2299 Rosemont Terrace in Furlong — listing photography for Cary Simons, January 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-06",
      source: { system: "hdphotohub", siteId: 819763 },
    },
  ],

  address: "2299 Rosemont Terrace, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in January 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2299 Rosemont Terrace, Furlong — photo 1"),
    image("main", "02-photo-02.jpg", "2299 Rosemont Terrace, Furlong — photo 2"),
    image("main", "03-photo-03.jpg", "2299 Rosemont Terrace, Furlong — photo 3"),
    image("main", "04-photo-04.jpg", "2299 Rosemont Terrace, Furlong — photo 4"),
    image("main", "05-photo-05.jpg", "2299 Rosemont Terrace, Furlong — photo 5"),
    image("main", "06-photo-06.jpg", "2299 Rosemont Terrace, Furlong — photo 6"),
    image("main", "07-photo-07.jpg", "2299 Rosemont Terrace, Furlong — photo 7"),
    image("main", "08-photo-08.jpg", "2299 Rosemont Terrace, Furlong — photo 8"),
  ],
};
