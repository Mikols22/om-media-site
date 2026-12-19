import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/31-co-rd-518-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/31-co-rd-518-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/31-co-rd-518-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "31-co-rd-518-princeton",
  title: "31 Co Rd 518, Princeton",
  description:
    "31 Co Rd 518 in Princeton — listing photography for Amanda Botwood, February 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-23",
      source: { system: "hdphotohub", siteId: 1327174 },
    },
  ],

  address: "31 Co Rd 518, Princeton, NJ",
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
    "Photographed for Amanda Botwood's listing in February 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "31 Co Rd 518, Princeton — photo 1"),
    image("main", "02-photo-02.jpg", "31 Co Rd 518, Princeton — photo 2"),
    image("main", "03-photo-03.jpg", "31 Co Rd 518, Princeton — photo 3"),
    image("main", "04-photo-04.jpg", "31 Co Rd 518, Princeton — photo 4"),
    image("main", "05-photo-05.jpg", "31 Co Rd 518, Princeton — photo 5"),
    image("main", "06-photo-06.jpg", "31 Co Rd 518, Princeton — photo 6"),
    image("main", "07-photo-07.jpg", "31 Co Rd 518, Princeton — photo 7"),
    image("main", "08-photo-08.jpg", "31 Co Rd 518, Princeton — photo 8"),
  ],
};
