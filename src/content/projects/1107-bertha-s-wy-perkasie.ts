import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1107-bertha-s-wy-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1107-bertha-s-wy-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1107-bertha-s-wy-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1107-bertha-s-wy-perkasie",
  title: "1107 Bertha's Wy, Perkasie",
  description:
    "1107 Bertha's Wy in Perkasie — listing photography for Caitlin Deppeler, August 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-23",
      source: { system: "hdphotohub", siteId: 1089302 },
    },
  ],

  address: "1107 Bertha's Wy, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caitlin Deppeler",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Caitlin Deppeler's listing in August 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1107 Bertha's Wy, Perkasie — photo 1"),
    image("main", "02-photo-02.jpg", "1107 Bertha's Wy, Perkasie — photo 2"),
    image("main", "03-photo-03.jpg", "1107 Bertha's Wy, Perkasie — photo 3"),
    image("main", "04-photo-04.jpg", "1107 Bertha's Wy, Perkasie — photo 4"),
    image("main", "05-photo-05.jpg", "1107 Bertha's Wy, Perkasie — photo 5"),
    image("main", "06-photo-06.jpg", "1107 Bertha's Wy, Perkasie — photo 6"),
    image("main", "07-photo-07.jpg", "1107 Bertha's Wy, Perkasie — photo 7"),
    image("main", "08-photo-08.jpg", "1107 Bertha's Wy, Perkasie — photo 8"),
  ],
};
