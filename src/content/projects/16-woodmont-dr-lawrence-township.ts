import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/16-woodmont-dr-lawrence-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/16-woodmont-dr-lawrence-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/16-woodmont-dr-lawrence-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "16-woodmont-dr-lawrence-township",
  title: "16 Woodmont Dr, Lawrence Township",
  description:
    "16 Woodmont Dr in Lawrence Township — listing photography for Yael Zakut, May 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-02",
      source: { system: "hdphotohub", siteId: 942512 },
    },
  ],

  address: "16 Woodmont Dr, Lawrence Township, NJ",
  locality: "Lawrence Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Yael Zakut's listing in May 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "16 Woodmont Dr, Lawrence Township — photo 1"),
    image("main", "02-photo-02.jpg", "16 Woodmont Dr, Lawrence Township — photo 2"),
    image("main", "03-photo-03.jpg", "16 Woodmont Dr, Lawrence Township — photo 3"),
    image("main", "04-photo-04.jpg", "16 Woodmont Dr, Lawrence Township — photo 4"),
    image("main", "05-photo-05.jpg", "16 Woodmont Dr, Lawrence Township — photo 5"),
    image("main", "06-photo-06.jpg", "16 Woodmont Dr, Lawrence Township — photo 6"),
    image("main", "07-photo-07.jpg", "16 Woodmont Dr, Lawrence Township — photo 7"),
    image("main", "08-photo-08.jpg", "16 Woodmont Dr, Lawrence Township — photo 8"),
  ],
};
