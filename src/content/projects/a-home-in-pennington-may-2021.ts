import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-pennington-may-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-pennington-may-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-pennington-may-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-pennington-may-2021",
  title: "A Sunny Ranch with a Big Deck — Pennington",
  description:
    "Photography of a ranch home with an open living space, white-railed deck and blooming rhododendrons in Pennington, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-19",
      source: { system: "hdphotohub", siteId: 267540 },
    },
  ],

  locality: "Pennington, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Pennington home in May 2021.",
    "An open kitchen and living room with a vaulted ceiling, a large white-railed deck, a wide green yard and pink rhododendrons in bloom stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home with a long driveway and detached garage"),
    image("main", "02-photo-02.jpg", "Bathroom with green walls and white wainscoting"),
    image("main", "03-photo-03.jpg", "Open kitchen and living room with a vaulted ceiling"),
    image("main", "04-photo-04.jpg", "Kitchen with white cabinets and stools"),
    image("main", "05-photo-05.jpg", "Front entry with a glass-panel door"),
    image("main", "06-photo-06.jpg", "Large deck with white lattice railing and seating"),
    image("main", "07-photo-07.jpg", "Wide green backyard with mature trees"),
    image("main", "08-photo-08.jpg", "Pink rhododendrons in bloom in the yard"),
  ],
};
