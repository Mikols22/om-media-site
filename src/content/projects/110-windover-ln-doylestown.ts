import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/110-windover-ln-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/110-windover-ln-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/110-windover-ln-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "110-windover-ln-doylestown",
  title: "110 Windover Ln, Doylestown",
  description:
    "110 Windover Ln in Doylestown — listing photography for Jeff Lavine, December 2020.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2020",
      date: "2020-12-15",
      source: { system: "hdphotohub", siteId: 186800 },
    },
  ],

  address: "110 Windover Ln, Doylestown, PA",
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
    "Photographed for Jeff Lavine's listing in December 2020: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "110 Windover Ln, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "110 Windover Ln, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "110 Windover Ln, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "110 Windover Ln, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "110 Windover Ln, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "110 Windover Ln, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "110 Windover Ln, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "110 Windover Ln, Doylestown — photo 8"),
  ],
};
