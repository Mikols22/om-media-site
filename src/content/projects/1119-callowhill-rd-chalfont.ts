import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1119-callowhill-rd-chalfont";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1119-callowhill-rd-chalfont/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1119-callowhill-rd-chalfont.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1119-callowhill-rd-chalfont",
  title: "1119 Callowhill Rd, Chalfont",
  description:
    "Real estate photography of 1119 Callowhill Rd, a stone home on wooded acreage in Chalfont, PA, listed by Georgi Sensing and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-12",
      source: { system: "hdphotohub", siteId: 651756 },
    },
  ],

  address: "1119 Callowhill Rd, Chalfont, PA",
  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Georgi Sensing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1119 Callowhill Rd in July 2022.",
    "The photos show the home amid mature trees, a stone facade, a white fireplace mantel, a wood kitchen open to dining, a vaulted family room and a sunny office with garden views.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home among mature trees"),
    image("main", "02-photo-02.jpg", "Stone facade with landscaped lawn"),
    image("main", "03-photo-03.jpg", "White fireplace mantel with dark surround"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and pendant lights"),
    image("main", "05-photo-05.jpg", "Vaulted family room with built-in shelving"),
    image("main", "06-photo-06.jpg", "Lower level with exposed beams and utilities"),
    image("main", "07-photo-07.jpg", "Bathroom with a wood vanity"),
    image("main", "08-photo-08.jpg", "Office with large windows and blue walls"),
  ],
};
