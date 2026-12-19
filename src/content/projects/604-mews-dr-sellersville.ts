import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/604-mews-dr-sellersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/604-mews-dr-sellersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/604-mews-dr-sellersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "604-mews-dr-sellersville",
  title: "604 Mews Dr, Sellersville",
  description:
    "604 Mews Dr in Sellersville — listing photography for Clinton Polchan, February 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-04",
      source: { system: "hdphotohub", siteId: 468430 },
    },
  ],

  address: "604 Mews Dr, Sellersville, PA",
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
    "Photographed for Clinton Polchan's listing in February 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "604 Mews Dr, Sellersville — photo 1"),
    image("main", "02-photo-02.jpg", "604 Mews Dr, Sellersville — photo 2"),
    image("main", "03-photo-03.jpg", "604 Mews Dr, Sellersville — photo 3"),
    image("main", "04-photo-04.jpg", "604 Mews Dr, Sellersville — photo 4"),
    image("main", "05-photo-05.jpg", "604 Mews Dr, Sellersville — photo 5"),
    image("main", "06-photo-06.jpg", "604 Mews Dr, Sellersville — photo 6"),
    image("main", "07-photo-07.jpg", "604 Mews Dr, Sellersville — photo 7"),
    image("main", "08-photo-08.jpg", "604 Mews Dr, Sellersville — photo 8"),
  ],
};
