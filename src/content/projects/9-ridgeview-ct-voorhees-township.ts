import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/9-ridgeview-ct-voorhees-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/9-ridgeview-ct-voorhees-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/9-ridgeview-ct-voorhees-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "9-ridgeview-ct-voorhees-township",
  title: "9 Ridgeview Ct, Voorhees Township",
  description:
    "9 Ridgeview Ct in Voorhees Township — listing photography for Jason Kravitz, March 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-31",
      source: { system: "hdphotohub", siteId: 911721 },
    },
  ],

  address: "9 Ridgeview Ct, Voorhees Township, NJ",
  locality: "Voorhees Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jason Kravitz's listing in March 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "9 Ridgeview Ct, Voorhees Township — photo 1"),
    image("main", "02-photo-02.jpg", "9 Ridgeview Ct, Voorhees Township — photo 2"),
    image("main", "03-photo-03.jpg", "9 Ridgeview Ct, Voorhees Township — photo 3"),
    image("main", "04-photo-04.jpg", "9 Ridgeview Ct, Voorhees Township — photo 4"),
    image("main", "05-photo-05.jpg", "9 Ridgeview Ct, Voorhees Township — photo 5"),
    image("main", "06-photo-06.jpg", "9 Ridgeview Ct, Voorhees Township — photo 6"),
    image("main", "07-photo-07.jpg", "9 Ridgeview Ct, Voorhees Township — photo 7"),
    image("main", "08-photo-08.jpg", "9 Ridgeview Ct, Voorhees Township — photo 8"),
  ],
};
