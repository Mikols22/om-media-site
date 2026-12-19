import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2110-marshall-ct-lansdale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2110-marshall-ct-lansdale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2110-marshall-ct-lansdale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2110-marshall-ct-lansdale",
  title: "2110 Marshall Ct, Lansdale",
  description:
    "2110 Marshall Ct in Lansdale — listing photography for Cary Simons, November 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2025",
      date: "2025-11-30",
      source: { system: "hdphotohub", siteId: 2683542 },
    },
  ],

  address: "2110 Marshall Ct, Lansdale, PA",
  locality: "Lansdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in November 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2110 Marshall Ct, Lansdale — photo 1"),
    image("main", "02-photo-02.jpg", "2110 Marshall Ct, Lansdale — photo 2"),
    image("main", "03-photo-03.jpg", "2110 Marshall Ct, Lansdale — photo 3"),
    image("main", "04-photo-04.jpg", "2110 Marshall Ct, Lansdale — photo 4"),
    image("main", "05-photo-05.jpg", "2110 Marshall Ct, Lansdale — photo 5"),
    image("main", "06-photo-06.jpg", "2110 Marshall Ct, Lansdale — photo 6"),
    image("main", "07-photo-07.jpg", "2110 Marshall Ct, Lansdale — photo 7"),
    image("main", "08-photo-08.jpg", "2110 Marshall Ct, Lansdale — photo 8"),
  ],
};
