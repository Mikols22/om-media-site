import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1211-kellers-church-rd-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1211-kellers-church-rd-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1211-kellers-church-rd-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1211-kellers-church-rd-perkasie",
  title: "1211 Kellers Church Rd, Perkasie",
  description:
    "1211 Kellers Church Rd in Perkasie — listing photography for Amy Emery, August 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-16",
      source: { system: "hdphotohub", siteId: 347901 },
    },
  ],

  address: "1211 Kellers Church Rd, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Amy Emery",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Amy Emery's listing in August 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1211 Kellers Church Rd, Perkasie — photo 1"),
    image("main", "02-photo-02.jpg", "1211 Kellers Church Rd, Perkasie — photo 2"),
    image("main", "03-photo-03.jpg", "1211 Kellers Church Rd, Perkasie — photo 3"),
    image("main", "04-photo-04.jpg", "1211 Kellers Church Rd, Perkasie — photo 4"),
    image("main", "05-photo-05.jpg", "1211 Kellers Church Rd, Perkasie — photo 5"),
    image("main", "06-photo-06.jpg", "1211 Kellers Church Rd, Perkasie — photo 6"),
    image("main", "07-photo-07.jpg", "1211 Kellers Church Rd, Perkasie — photo 7"),
    image("main", "08-photo-08.jpg", "1211 Kellers Church Rd, Perkasie — photo 8"),
  ],
};
