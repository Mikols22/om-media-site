import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/37-gordon-way-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/37-gordon-way-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/37-gordon-way-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "37-gordon-way-princeton",
  title: "37 Gordon Way, Princeton",
  description:
    "37 Gordon Way in Princeton — listing photography for Yael Zakut, March 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-11",
      source: { system: "hdphotohub", siteId: 500530 },
    },
  ],

  address: "37 Gordon Way, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Yael Zakut's listing in March 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "37 Gordon Way, Princeton — photo 1"),
    image("main", "02-photo-02.jpg", "37 Gordon Way, Princeton — photo 2"),
    image("main", "03-photo-03.jpg", "37 Gordon Way, Princeton — photo 3"),
    image("main", "04-photo-04.jpg", "37 Gordon Way, Princeton — photo 4"),
    image("main", "05-photo-05.jpg", "37 Gordon Way, Princeton — photo 5"),
    image("main", "06-photo-06.jpg", "37 Gordon Way, Princeton — photo 6"),
    image("main", "07-photo-07.jpg", "37 Gordon Way, Princeton — photo 7"),
    image("main", "08-photo-08.jpg", "37 Gordon Way, Princeton — photo 8"),
  ],
};
