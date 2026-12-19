import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/211-shivers-run-ct-mullica-hill";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/211-shivers-run-ct-mullica-hill/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/211-shivers-run-ct-mullica-hill.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "211-shivers-run-ct-mullica-hill",
  title: "211 Shivers Run Ct, Mullica Hill",
  description:
    "211 Shivers Run Ct in Mullica Hill — listing photography for Juliana Martell, March 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-22",
      source: { system: "hdphotohub", siteId: 1370682 },
    },
  ],

  address: "211 Shivers Run Ct, Mullica Hill, NJ",
  locality: "Mullica Hill, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Juliana Martell's listing in March 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "211 Shivers Run Ct, Mullica Hill — photo 1"),
    image("main", "02-photo-02.jpg", "211 Shivers Run Ct, Mullica Hill — photo 2"),
    image("main", "03-photo-03.jpg", "211 Shivers Run Ct, Mullica Hill — photo 3"),
    image("main", "04-photo-04.jpg", "211 Shivers Run Ct, Mullica Hill — photo 4"),
    image("main", "05-photo-05.jpg", "211 Shivers Run Ct, Mullica Hill — photo 5"),
    image("main", "06-photo-06.jpg", "211 Shivers Run Ct, Mullica Hill — photo 6"),
    image("main", "07-photo-07.jpg", "211 Shivers Run Ct, Mullica Hill — photo 7"),
    image("main", "08-photo-08.jpg", "211 Shivers Run Ct, Mullica Hill — photo 8"),
  ],
};
