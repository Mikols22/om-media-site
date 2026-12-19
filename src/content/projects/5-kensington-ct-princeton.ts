import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5-kensington-ct-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5-kensington-ct-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5-kensington-ct-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5-kensington-ct-princeton",
  title: "5 Kensington Ct, Princeton",
  description:
    "5 Kensington Ct in Princeton — listing photography for Yael Zakut, October 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-25",
      source: { system: "hdphotohub", siteId: 403474 },
    },
  ],

  address: "5 Kensington Ct, Princeton, NJ",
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
    "Photographed for Yael Zakut's listing in October 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "5 Kensington Ct, Princeton — photo 1"),
    image("main", "02-photo-02.jpg", "5 Kensington Ct, Princeton — photo 2"),
    image("main", "03-photo-03.jpg", "5 Kensington Ct, Princeton — photo 3"),
    image("main", "04-photo-04.jpg", "5 Kensington Ct, Princeton — photo 4"),
    image("main", "05-photo-05.jpg", "5 Kensington Ct, Princeton — photo 5"),
    image("main", "06-photo-06.jpg", "5 Kensington Ct, Princeton — photo 6"),
    image("main", "07-photo-07.jpg", "5 Kensington Ct, Princeton — photo 7"),
    image("main", "08-photo-08.jpg", "5 Kensington Ct, Princeton — photo 8"),
  ],
};
