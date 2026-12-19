import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/203-victoria-ct-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/203-victoria-ct-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/203-victoria-ct-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "203-victoria-ct-doylestown",
  title: "203 Victoria Ct, Doylestown",
  description:
    "203 Victoria Ct in Doylestown — listing photography for Kurt Marhefka, January 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2024",
      date: "2024-01-29",
      source: { system: "hdphotohub", siteId: 1286515 },
    },
  ],

  address: "203 Victoria Ct, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Kurt Marhefka's listing in January 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "203 Victoria Ct, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "203 Victoria Ct, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "203 Victoria Ct, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "203 Victoria Ct, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "203 Victoria Ct, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "203 Victoria Ct, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "203 Victoria Ct, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "203 Victoria Ct, Doylestown — photo 8"),
  ],
};
