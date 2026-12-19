import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8-pamlico-ct-fieldsboro";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8-pamlico-ct-fieldsboro/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8-pamlico-ct-fieldsboro.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8-pamlico-ct-fieldsboro",
  title: "8 Pamlico Ct, Fieldsboro",
  description:
    "8 Pamlico Ct in Fieldsboro — listing photography for Madeline Jones, May 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-07",
      source: { system: "hdphotohub", siteId: 2172824 },
    },
  ],

  address: "8 Pamlico Ct, Fieldsboro, NJ",
  locality: "Fieldsboro, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Madeline Jones",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Madeline Jones's listing in May 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "8 Pamlico Ct, Fieldsboro — photo 1"),
    image("main", "02-photo-02.jpg", "8 Pamlico Ct, Fieldsboro — photo 2"),
    image("main", "03-photo-03.jpg", "8 Pamlico Ct, Fieldsboro — photo 3"),
    image("main", "04-photo-04.jpg", "8 Pamlico Ct, Fieldsboro — photo 4"),
    image("main", "05-photo-05.jpg", "8 Pamlico Ct, Fieldsboro — photo 5"),
    image("main", "06-photo-06.jpg", "8 Pamlico Ct, Fieldsboro — photo 6"),
    image("main", "07-photo-07.jpg", "8 Pamlico Ct, Fieldsboro — photo 7"),
    image("main", "08-photo-08.jpg", "8 Pamlico Ct, Fieldsboro — photo 8"),
  ],
};
