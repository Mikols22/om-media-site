import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/210-sandpiper-ct-pennington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/210-sandpiper-ct-pennington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/210-sandpiper-ct-pennington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "210-sandpiper-ct-pennington",
  title: "210 Sandpiper Ct, Pennington",
  description:
    "210 Sandpiper Ct in Pennington — listing photography for Dave Marcolla, April 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-12",
      source: { system: "hdphotohub", siteId: 243097 },
    },
  ],

  address: "210 Sandpiper Ct, Pennington, NJ",
  locality: "Pennington, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Dave Marcolla's listing in April 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "210 Sandpiper Ct, Pennington — photo 1"),
    image("main", "02-photo-02.jpg", "210 Sandpiper Ct, Pennington — photo 2"),
    image("main", "03-photo-03.jpg", "210 Sandpiper Ct, Pennington — photo 3"),
    image("main", "04-photo-04.jpg", "210 Sandpiper Ct, Pennington — photo 4"),
    image("main", "05-photo-05.jpg", "210 Sandpiper Ct, Pennington — photo 5"),
    image("main", "06-photo-06.jpg", "210 Sandpiper Ct, Pennington — photo 6"),
    image("main", "07-photo-07.jpg", "210 Sandpiper Ct, Pennington — photo 7"),
    image("main", "08-photo-08.jpg", "210 Sandpiper Ct, Pennington — photo 8"),
  ],
};
