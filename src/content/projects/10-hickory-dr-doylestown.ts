import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/10-hickory-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/10-hickory-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/10-hickory-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "10-hickory-dr-doylestown",
  title: "10 Hickory Dr, Doylestown",
  description:
    "Real estate photography of 10 Hickory Dr, a colonial with a screened sunroom and a large wooded yard in Doylestown, PA, listed by Ali Jankowski and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-20",
      source: { system: "hdphotohub", siteId: 2210216 },
    },
  ],

  address: "10 Hickory Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 10 Hickory Dr in Doylestown in May 2025.",
    "The photos show the colonial at the end of a curving driveway, a sunny living room, a wood kitchen, a bright sunroom with teal wicker furniture and a broad backyard with a deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home at the end of a curving driveway with mature trees"),
    image("main", "02-photo-02.jpg", "Living room with red sofas, large window and wood floors"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and a grey countertop"),
    image("main", "04-photo-04.jpg", "Sunroom with teal wicker furniture and windows on three sides"),
    image("main", "05-photo-05.jpg", "Backyard lawn with deck stairs and tall trees"),
    image("main", "06-photo-06.jpg", "Tiled walk-in shower"),
    image("main", "07-photo-07.jpg", "Rear lawn with the colonial behind the trees"),
    image("main", "08-photo-08.jpg", "Sunroom with teal wicker seating and garden views"),
  ],
};
