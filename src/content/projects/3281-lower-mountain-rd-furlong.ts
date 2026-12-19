import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3281-lower-mountain-rd-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3281-lower-mountain-rd-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3281-lower-mountain-rd-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3281-lower-mountain-rd-furlong",
  title: "3281 Lower Mountain Rd, Furlong",
  description:
    "3281 Lower Mountain Rd in Furlong — listing photography for Jeff Lavine, October 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-12",
      source: { system: "hdphotohub", siteId: 764331 },
    },
  ],

  address: "3281 Lower Mountain Rd, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jeff Lavine's listing in October 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "3281 Lower Mountain Rd, Furlong — photo 1"),
    image("main", "02-photo-02.jpg", "3281 Lower Mountain Rd, Furlong — photo 2"),
    image("main", "03-photo-03.jpg", "3281 Lower Mountain Rd, Furlong — photo 3"),
    image("main", "04-photo-04.jpg", "3281 Lower Mountain Rd, Furlong — photo 4"),
    image("main", "05-photo-05.jpg", "3281 Lower Mountain Rd, Furlong — photo 5"),
    image("main", "06-photo-06.jpg", "3281 Lower Mountain Rd, Furlong — photo 6"),
    image("main", "07-photo-07.jpg", "3281 Lower Mountain Rd, Furlong — photo 7"),
    image("main", "08-photo-08.jpg", "3281 Lower Mountain Rd, Furlong — photo 8"),
  ],
};
