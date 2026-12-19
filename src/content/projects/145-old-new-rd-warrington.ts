import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/145-old-new-rd-warrington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/145-old-new-rd-warrington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/145-old-new-rd-warrington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "145-old-new-rd-warrington",
  title: "145 Old New Rd, Warrington",
  description:
    "145 Old New Rd in Warrington — listing photography for Jeff Lavine, March 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-13",
      source: { system: "hdphotohub", siteId: 870453 },
    },
  ],

  address: "145 Old New Rd, Warrington, PA",
  locality: "Warrington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jeff Lavine's listing in March 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "145 Old New Rd, Warrington — photo 1"),
    image("main", "02-photo-02.jpg", "145 Old New Rd, Warrington — photo 2"),
    image("main", "03-photo-03.jpg", "145 Old New Rd, Warrington — photo 3"),
    image("main", "04-photo-04.jpg", "145 Old New Rd, Warrington — photo 4"),
    image("main", "05-photo-05.jpg", "145 Old New Rd, Warrington — photo 5"),
    image("main", "06-photo-06.jpg", "145 Old New Rd, Warrington — photo 6"),
    image("main", "07-photo-07.jpg", "145 Old New Rd, Warrington — photo 7"),
    image("main", "08-photo-08.jpg", "145 Old New Rd, Warrington — photo 8"),
  ],
};
