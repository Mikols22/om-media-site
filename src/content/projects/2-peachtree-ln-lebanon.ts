import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2-peachtree-ln-lebanon";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2-peachtree-ln-lebanon/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2-peachtree-ln-lebanon.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2-peachtree-ln-lebanon",
  title: "2 Peachtree Ln, Lebanon",
  description:
    "2 Peachtree Ln in Lebanon — listing photography for Stefan Dahlmark, March 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-25",
      source: { system: "hdphotohub", siteId: 492072 },
    },
  ],

  address: "2 Peachtree Ln, Lebanon, NJ",
  locality: "Lebanon, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Stefan Dahlmark's listing in March 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2 Peachtree Ln, Lebanon — photo 1"),
    image("main", "02-photo-02.jpg", "2 Peachtree Ln, Lebanon — photo 2"),
    image("main", "03-photo-03.jpg", "2 Peachtree Ln, Lebanon — photo 3"),
    image("main", "04-photo-04.jpg", "2 Peachtree Ln, Lebanon — photo 4"),
    image("main", "05-photo-05.jpg", "2 Peachtree Ln, Lebanon — photo 5"),
    image("main", "06-photo-06.jpg", "2 Peachtree Ln, Lebanon — photo 6"),
    image("main", "07-photo-07.jpg", "2 Peachtree Ln, Lebanon — photo 7"),
    image("main", "08-photo-08.jpg", "2 Peachtree Ln, Lebanon — photo 8"),
  ],
};
