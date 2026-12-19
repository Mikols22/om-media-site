import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/417-henley-ct-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/417-henley-ct-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/417-henley-ct-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "417-henley-ct-doylestown",
  title: "417 Henley Ct, Doylestown",
  description:
    "417 Henley Ct in Doylestown — listing photography for Jeff Lavine, April 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-29",
      source: { system: "hdphotohub", siteId: 2170254 },
    },
  ],

  address: "417 Henley Ct, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jeff Lavine's listing in April 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "417 Henley Ct, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "417 Henley Ct, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "417 Henley Ct, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "417 Henley Ct, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "417 Henley Ct, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "417 Henley Ct, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "417 Henley Ct, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "417 Henley Ct, Doylestown — photo 8"),
  ],
};
