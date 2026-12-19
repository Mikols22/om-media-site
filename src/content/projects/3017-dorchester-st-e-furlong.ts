import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3017-dorchester-st-e-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3017-dorchester-st-e-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3017-dorchester-st-e-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3017-dorchester-st-e-furlong",
  title: "3017 Dorchester St E, Furlong",
  description:
    "3017 Dorchester St E in Furlong — listing photography for Lisa Povlow, June 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-15",
      source: { system: "hdphotohub", siteId: 619913 },
    },
  ],

  address: "3017 Dorchester St E, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Lisa Povlow's listing in June 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "3017 Dorchester St E, Furlong — photo 1"),
    image("main", "02-photo-02.jpg", "3017 Dorchester St E, Furlong — photo 2"),
    image("main", "03-photo-03.jpg", "3017 Dorchester St E, Furlong — photo 3"),
    image("main", "04-photo-04.jpg", "3017 Dorchester St E, Furlong — photo 4"),
    image("main", "05-photo-05.jpg", "3017 Dorchester St E, Furlong — photo 5"),
    image("main", "06-photo-06.jpg", "3017 Dorchester St E, Furlong — photo 6"),
    image("main", "07-photo-07.jpg", "3017 Dorchester St E, Furlong — photo 7"),
    image("main", "08-photo-08.jpg", "3017 Dorchester St E, Furlong — photo 8"),
  ],
};
