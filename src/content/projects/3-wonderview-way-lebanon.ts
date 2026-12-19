import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3-wonderview-way-lebanon";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3-wonderview-way-lebanon/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3-wonderview-way-lebanon.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3-wonderview-way-lebanon",
  title: "3 Wonderview Way, Lebanon",
  description:
    "3 Wonderview Way in Lebanon — listing photography for Stefan Dahlmark, May 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-06",
      source: { system: "hdphotohub", siteId: 953654 },
    },
  ],

  address: "3 Wonderview Way, Lebanon, NJ",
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
    "Photographed for Stefan Dahlmark's listing in May 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "3 Wonderview Way, Lebanon — photo 1"),
    image("main", "02-photo-02.jpg", "3 Wonderview Way, Lebanon — photo 2"),
    image("main", "03-photo-03.jpg", "3 Wonderview Way, Lebanon — photo 3"),
    image("main", "04-photo-04.jpg", "3 Wonderview Way, Lebanon — photo 4"),
    image("main", "05-photo-05.jpg", "3 Wonderview Way, Lebanon — photo 5"),
    image("main", "06-photo-06.jpg", "3 Wonderview Way, Lebanon — photo 6"),
    image("main", "07-photo-07.jpg", "3 Wonderview Way, Lebanon — photo 7"),
    image("main", "08-photo-08.jpg", "3 Wonderview Way, Lebanon — photo 8"),
  ],
};
