import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/18-holme-ct-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/18-holme-ct-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/18-holme-ct-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "18-holme-ct-newtown",
  title: "18 Holme Ct, Newtown",
  description:
    "18 Holme Ct in Newtown — listing photography for Mesina Rutstein, January 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2025",
      date: "2025-01-29",
      source: { system: "hdphotohub", siteId: 1951234 },
    },
  ],

  address: "18 Holme Ct, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mesina Rutstein",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Mesina Rutstein's listing in January 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "18 Holme Ct, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "18 Holme Ct, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "18 Holme Ct, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "18 Holme Ct, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "18 Holme Ct, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "18 Holme Ct, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "18 Holme Ct, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "18 Holme Ct, Newtown — photo 8"),
  ],
};
