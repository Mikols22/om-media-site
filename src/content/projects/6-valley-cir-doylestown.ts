import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6-valley-cir-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6-valley-cir-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6-valley-cir-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6-valley-cir-doylestown",
  title: "6 Valley Cir, Doylestown",
  description:
    "6 Valley Cir in Doylestown — listing photography for Robyn O'Hara, April 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-16",
      source: { system: "hdphotohub", siteId: 542517 },
    },
  ],

  address: "6 Valley Cir, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Robyn O'Hara's listing in April 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "6 Valley Cir, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "6 Valley Cir, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "6 Valley Cir, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "6 Valley Cir, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "6 Valley Cir, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "6 Valley Cir, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "6 Valley Cir, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "6 Valley Cir, Doylestown — photo 8"),
  ],
};
