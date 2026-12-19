import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/51-rittenhouse-rd-stockton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/51-rittenhouse-rd-stockton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/51-rittenhouse-rd-stockton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "51-rittenhouse-rd-stockton",
  title: "51 Rittenhouse Rd, Stockton",
  description:
    "51 Rittenhouse Rd in Stockton — listing photography for Stefan Dahlmark, January 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2022",
      date: "2022-01-27",
      source: { system: "hdphotohub", siteId: 451742 },
    },
  ],

  address: "51 Rittenhouse Rd, Stockton, NJ",
  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Stefan Dahlmark's listing in January 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "51 Rittenhouse Rd, Stockton — photo 1"),
    image("main", "02-photo-02.jpg", "51 Rittenhouse Rd, Stockton — photo 2"),
    image("main", "03-photo-03.jpg", "51 Rittenhouse Rd, Stockton — photo 3"),
    image("main", "04-photo-04.jpg", "51 Rittenhouse Rd, Stockton — photo 4"),
    image("main", "05-photo-05.jpg", "51 Rittenhouse Rd, Stockton — photo 5"),
    image("main", "06-photo-06.jpg", "51 Rittenhouse Rd, Stockton — photo 6"),
    image("main", "07-photo-07.jpg", "51 Rittenhouse Rd, Stockton — photo 7"),
    image("main", "08-photo-08.jpg", "51 Rittenhouse Rd, Stockton — photo 8"),
  ],
};
