import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1334-river-rd-titusville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1334-river-rd-titusville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1334-river-rd-titusville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1334-river-rd-titusville",
  title: "1334 River Rd, Titusville",
  description:
    "1334 River Rd in Titusville — listing photography for Revi Haviv, June 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-29",
      source: { system: "hdphotohub", siteId: 1030468 },
    },
  ],

  address: "1334 River Rd, Titusville, NJ",
  locality: "Titusville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Revi Haviv's listing in June 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1334 River Rd, Titusville — photo 1"),
    image("main", "02-photo-02.jpg", "1334 River Rd, Titusville — photo 2"),
    image("main", "03-photo-03.jpg", "1334 River Rd, Titusville — photo 3"),
    image("main", "04-photo-04.jpg", "1334 River Rd, Titusville — photo 4"),
    image("main", "05-photo-05.jpg", "1334 River Rd, Titusville — photo 5"),
    image("main", "06-photo-06.jpg", "1334 River Rd, Titusville — photo 6"),
    image("main", "07-photo-07.jpg", "1334 River Rd, Titusville — photo 7"),
    image("main", "08-photo-08.jpg", "1334 River Rd, Titusville — photo 8"),
  ],
};
