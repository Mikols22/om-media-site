import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4-maple-ave-sellersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4-maple-ave-sellersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4-maple-ave-sellersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4-maple-ave-sellersville",
  title: "4 Maple Ave, Sellersville",
  description:
    "4 Maple Ave in Sellersville — listing photography for Clinton Polchan, August 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-11",
      source: { system: "hdphotohub", siteId: 1083745 },
    },
  ],

  address: "4 Maple Ave, Sellersville, PA",
  locality: "Sellersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Clinton Polchan's listing in August 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "4 Maple Ave, Sellersville — photo 1"),
    image("main", "02-photo-02.jpg", "4 Maple Ave, Sellersville — photo 2"),
    image("main", "03-photo-03.jpg", "4 Maple Ave, Sellersville — photo 3"),
    image("main", "04-photo-04.jpg", "4 Maple Ave, Sellersville — photo 4"),
    image("main", "05-photo-05.jpg", "4 Maple Ave, Sellersville — photo 5"),
    image("main", "06-photo-06.jpg", "4 Maple Ave, Sellersville — photo 6"),
    image("main", "07-photo-07.jpg", "4 Maple Ave, Sellersville — photo 7"),
    image("main", "08-photo-08.jpg", "4 Maple Ave, Sellersville — photo 8"),
  ],
};
