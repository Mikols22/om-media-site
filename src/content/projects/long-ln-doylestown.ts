import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/long-ln-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/long-ln-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/long-ln-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "long-ln-doylestown",
  title: "Long Ln, Doylestown",
  description:
    "Long Ln in Doylestown — listing photography for Jay Spaziano, April 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-20",
      source: { system: "hdphotohub", siteId: 251669 },
    },
  ],

  address: "Long Ln, Doylestown, PA",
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
    "Photographed for Jay Spaziano's listing in April 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Long Ln, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "Long Ln, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "Long Ln, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "Long Ln, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "Long Ln, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "Long Ln, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "Long Ln, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "Long Ln, Doylestown — photo 8"),
  ],
};
