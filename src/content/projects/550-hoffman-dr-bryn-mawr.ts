import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/550-hoffman-dr-bryn-mawr";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/550-hoffman-dr-bryn-mawr/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/550-hoffman-dr-bryn-mawr.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "550-hoffman-dr-bryn-mawr",
  title: "550 Hoffman Dr, Bryn Mawr",
  description:
    "550 Hoffman Dr in Bryn Mawr — listing photography for Martin Millner, February 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-26",
      source: { system: "hdphotohub", siteId: 212841 },
    },
  ],

  address: "550 Hoffman Dr, Bryn Mawr, PA",
  locality: "Bryn Mawr, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Martin Millner's listing in February 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "550 Hoffman Dr, Bryn Mawr — photo 1"),
    image("main", "02-photo-02.jpg", "550 Hoffman Dr, Bryn Mawr — photo 2"),
    image("main", "03-photo-03.jpg", "550 Hoffman Dr, Bryn Mawr — photo 3"),
    image("main", "04-photo-04.jpg", "550 Hoffman Dr, Bryn Mawr — photo 4"),
    image("main", "05-photo-05.jpg", "550 Hoffman Dr, Bryn Mawr — photo 5"),
    image("main", "06-photo-06.jpg", "550 Hoffman Dr, Bryn Mawr — photo 6"),
    image("main", "07-photo-07.jpg", "550 Hoffman Dr, Bryn Mawr — photo 7"),
    image("main", "08-photo-08.jpg", "550 Hoffman Dr, Bryn Mawr — photo 8"),
  ],
};
