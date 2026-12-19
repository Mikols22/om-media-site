import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/511-red-oak-dr-elkins-park";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/511-red-oak-dr-elkins-park/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/511-red-oak-dr-elkins-park.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "511-red-oak-dr-elkins-park",
  title: "511 Red Oak Dr, Elkins Park",
  description:
    "511 Red Oak Dr in Elkins Park — listing photography for Ali Jankowski, December 2020.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2020",
      date: "2020-12-15",
      source: { system: "hdphotohub", siteId: 188227 },
    },
  ],

  address: "511 Red Oak Dr, Elkins Park, PA",
  locality: "Elkins Park, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ali Jankowski's listing in December 2020: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "511 Red Oak Dr, Elkins Park — photo 1"),
    image("main", "02-photo-02.jpg", "511 Red Oak Dr, Elkins Park — photo 2"),
    image("main", "03-photo-03.jpg", "511 Red Oak Dr, Elkins Park — photo 3"),
    image("main", "04-photo-04.jpg", "511 Red Oak Dr, Elkins Park — photo 4"),
    image("main", "05-photo-05.jpg", "511 Red Oak Dr, Elkins Park — photo 5"),
    image("main", "06-photo-06.jpg", "511 Red Oak Dr, Elkins Park — photo 6"),
    image("main", "07-photo-07.jpg", "511 Red Oak Dr, Elkins Park — photo 7"),
    image("main", "08-photo-08.jpg", "511 Red Oak Dr, Elkins Park — photo 8"),
  ],
};
