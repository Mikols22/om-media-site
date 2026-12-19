import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1504-springfield-ct-jamison";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1504-springfield-ct-jamison/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1504-springfield-ct-jamison.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1504-springfield-ct-jamison",
  title: "1504 Springfield Ct, Jamison",
  description:
    "1504 Springfield Ct in Jamison — listing photography for Martin Millner, October 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2025",
      date: "2025-10-07",
      source: { system: "hdphotohub", siteId: 2586531 },
    },
  ],

  address: "1504 Springfield Ct, Jamison, PA",
  locality: "Jamison, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Martin Millner's listing in October 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1504 Springfield Ct, Jamison — photo 1"),
    image("main", "02-photo-02.jpg", "1504 Springfield Ct, Jamison — photo 2"),
    image("main", "03-photo-03.jpg", "1504 Springfield Ct, Jamison — photo 3"),
    image("main", "04-photo-04.jpg", "1504 Springfield Ct, Jamison — photo 4"),
    image("main", "05-photo-05.jpg", "1504 Springfield Ct, Jamison — photo 5"),
    image("main", "06-photo-06.jpg", "1504 Springfield Ct, Jamison — photo 6"),
    image("main", "07-photo-07.jpg", "1504 Springfield Ct, Jamison — photo 7"),
    image("main", "08-photo-08.jpg", "1504 Springfield Ct, Jamison — photo 8"),
  ],
};
