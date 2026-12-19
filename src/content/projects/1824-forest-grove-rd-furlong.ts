import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1824-forest-grove-rd-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1824-forest-grove-rd-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1824-forest-grove-rd-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1824-forest-grove-rd-furlong",
  title: "1824 Forest Grove Rd, Furlong",
  description:
    "1824 Forest Grove Rd in Furlong — listing photography for Jeff Lavine, April 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-11",
      source: { system: "hdphotohub", siteId: 923613 },
    },
  ],

  address: "1824 Forest Grove Rd, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jeff Lavine's listing in April 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1824 Forest Grove Rd, Furlong — photo 1"),
    image("main", "02-photo-02.jpg", "1824 Forest Grove Rd, Furlong — photo 2"),
    image("main", "03-photo-03.jpg", "1824 Forest Grove Rd, Furlong — photo 3"),
    image("main", "04-photo-04.jpg", "1824 Forest Grove Rd, Furlong — photo 4"),
    image("main", "05-photo-05.jpg", "1824 Forest Grove Rd, Furlong — photo 5"),
    image("main", "06-photo-06.jpg", "1824 Forest Grove Rd, Furlong — photo 6"),
    image("main", "07-photo-07.jpg", "1824 Forest Grove Rd, Furlong — photo 7"),
    image("main", "08-photo-08.jpg", "1824 Forest Grove Rd, Furlong — photo 8"),
  ],
};
