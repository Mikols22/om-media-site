import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/105-grand-vw-ave-hopewell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/105-grand-vw-ave-hopewell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/105-grand-vw-ave-hopewell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "105-grand-vw-ave-hopewell",
  title: "105 Grand Vw Ave, Hopewell",
  description:
    "105 Grand Vw Ave in Hopewell — listing photography for Yael Zakut, April 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-17",
      source: { system: "hdphotohub", siteId: 933457 },
    },
  ],

  address: "105 Grand Vw Ave, Hopewell, NJ",
  locality: "Hopewell, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Yael Zakut's listing in April 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "105 Grand Vw Ave, Hopewell — photo 1"),
    image("main", "02-photo-02.jpg", "105 Grand Vw Ave, Hopewell — photo 2"),
    image("main", "03-photo-03.jpg", "105 Grand Vw Ave, Hopewell — photo 3"),
    image("main", "04-photo-04.jpg", "105 Grand Vw Ave, Hopewell — photo 4"),
    image("main", "05-photo-05.jpg", "105 Grand Vw Ave, Hopewell — photo 5"),
    image("main", "06-photo-06.jpg", "105 Grand Vw Ave, Hopewell — photo 6"),
    image("main", "07-photo-07.jpg", "105 Grand Vw Ave, Hopewell — photo 7"),
    image("main", "08-photo-08.jpg", "105 Grand Vw Ave, Hopewell — photo 8"),
  ],
};
