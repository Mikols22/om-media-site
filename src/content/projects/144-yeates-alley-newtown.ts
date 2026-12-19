import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/144-yeates-alley-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/144-yeates-alley-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/144-yeates-alley-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "144-yeates-alley-newtown",
  title: "144 Yeates Alley, Newtown",
  description:
    "144 Yeates Alley in Newtown — listing photography for Gina Spaziano, May 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-27",
      source: { system: "hdphotohub", siteId: 279127 },
    },
  ],

  address: "144 Yeates Alley, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Gina Spaziano's listing in May 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "144 Yeates Alley, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "144 Yeates Alley, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "144 Yeates Alley, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "144 Yeates Alley, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "144 Yeates Alley, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "144 Yeates Alley, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "144 Yeates Alley, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "144 Yeates Alley, Newtown — photo 8"),
  ],
};
