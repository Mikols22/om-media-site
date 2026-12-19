import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/62-dogwood-hill-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/62-dogwood-hill-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/62-dogwood-hill-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "62-dogwood-hill-princeton",
  title: "62 Dogwood Hill, Princeton",
  description:
    "62 Dogwood Hill in Princeton — listing photography for Amanda Botwood, April 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-15",
      source: { system: "hdphotohub", siteId: 530381 },
    },
  ],

  address: "62 Dogwood Hill, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Amanda Botwood",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Amanda Botwood's listing in April 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "62 Dogwood Hill, Princeton — photo 1"),
    image("main", "02-photo-02.jpg", "62 Dogwood Hill, Princeton — photo 2"),
    image("main", "03-photo-03.jpg", "62 Dogwood Hill, Princeton — photo 3"),
    image("main", "04-photo-04.jpg", "62 Dogwood Hill, Princeton — photo 4"),
    image("main", "05-photo-05.jpg", "62 Dogwood Hill, Princeton — photo 5"),
    image("main", "06-photo-06.jpg", "62 Dogwood Hill, Princeton — photo 6"),
    image("main", "07-photo-07.jpg", "62 Dogwood Hill, Princeton — photo 7"),
    image("main", "08-photo-08.jpg", "62 Dogwood Hill, Princeton — photo 8"),
  ],
};
