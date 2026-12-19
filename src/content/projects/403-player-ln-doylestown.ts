import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/403-player-ln-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/403-player-ln-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/403-player-ln-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "403-player-ln-doylestown",
  title: "403 Player Ln, Doylestown",
  description:
    "403 Player Ln in Doylestown — listing photography for Stacy Hilman, February 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-05",
      source: { system: "hdphotohub", siteId: 1296893 },
    },
  ],

  address: "403 Player Ln, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stacy Hilman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Stacy Hilman's listing in February 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "403 Player Ln, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "403 Player Ln, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "403 Player Ln, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "403 Player Ln, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "403 Player Ln, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "403 Player Ln, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "403 Player Ln, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "403 Player Ln, Doylestown — photo 8"),
  ],
};
