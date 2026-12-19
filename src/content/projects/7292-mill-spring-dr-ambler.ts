import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7292-mill-spring-dr-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7292-mill-spring-dr-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7292-mill-spring-dr-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7292-mill-spring-dr-ambler",
  title: "7292 Mill Spring Dr, Ambler",
  description:
    "7292 Mill Spring Dr in Ambler — listing photography for Wendie Steffens, April 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-11",
      source: { system: "hdphotohub", siteId: 1415099 },
    },
  ],

  address: "7292 Mill Spring Dr, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Wendie Steffens's listing in April 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "7292 Mill Spring Dr, Ambler — photo 1"),
    image("main", "02-photo-02.jpg", "7292 Mill Spring Dr, Ambler — photo 2"),
    image("main", "03-photo-03.jpg", "7292 Mill Spring Dr, Ambler — photo 3"),
    image("main", "04-photo-04.jpg", "7292 Mill Spring Dr, Ambler — photo 4"),
    image("main", "05-photo-05.jpg", "7292 Mill Spring Dr, Ambler — photo 5"),
    image("main", "06-photo-06.jpg", "7292 Mill Spring Dr, Ambler — photo 6"),
    image("main", "07-photo-07.jpg", "7292 Mill Spring Dr, Ambler — photo 7"),
    image("main", "08-photo-08.jpg", "7292 Mill Spring Dr, Ambler — photo 8"),
  ],
};
