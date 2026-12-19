import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4175-spalding-dr-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4175-spalding-dr-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4175-spalding-dr-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4175-spalding-dr-perkasie",
  title: "4175 Spalding Dr, Perkasie",
  description:
    "4175 Spalding Dr in Perkasie — listing photography for Jeff Lavine, June 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-19",
      source: { system: "hdphotohub", siteId: 1016675 },
    },
  ],

  address: "4175 Spalding Dr, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jeff Lavine's listing in June 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "4175 Spalding Dr, Perkasie — photo 1"),
    image("main", "02-photo-02.jpg", "4175 Spalding Dr, Perkasie — photo 2"),
    image("main", "03-photo-03.jpg", "4175 Spalding Dr, Perkasie — photo 3"),
    image("main", "04-photo-04.jpg", "4175 Spalding Dr, Perkasie — photo 4"),
    image("main", "05-photo-05.jpg", "4175 Spalding Dr, Perkasie — photo 5"),
    image("main", "06-photo-06.jpg", "4175 Spalding Dr, Perkasie — photo 6"),
    image("main", "07-photo-07.jpg", "4175 Spalding Dr, Perkasie — photo 7"),
    image("main", "08-photo-08.jpg", "4175 Spalding Dr, Perkasie — photo 8"),
  ],
};
