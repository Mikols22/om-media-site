import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/15-auburn-rd-woodstown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/15-auburn-rd-woodstown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/15-auburn-rd-woodstown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "15-auburn-rd-woodstown",
  title: "15 Auburn Rd, Woodstown",
  description:
    "15 Auburn Rd in Woodstown — listing photography for Juliana Martell, August 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-15",
      source: { system: "hdphotohub", siteId: 1663202 },
    },
  ],

  address: "15 Auburn Rd, Woodstown, NJ",
  locality: "Woodstown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Juliana Martell's listing in August 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "15 Auburn Rd, Woodstown — photo 1"),
    image("main", "02-photo-02.jpg", "15 Auburn Rd, Woodstown — photo 2"),
    image("main", "03-photo-03.jpg", "15 Auburn Rd, Woodstown — photo 3"),
    image("main", "04-photo-04.jpg", "15 Auburn Rd, Woodstown — photo 4"),
    image("main", "05-photo-05.jpg", "15 Auburn Rd, Woodstown — photo 5"),
    image("main", "06-photo-06.jpg", "15 Auburn Rd, Woodstown — photo 6"),
    image("main", "07-photo-07.jpg", "15 Auburn Rd, Woodstown — photo 7"),
    image("main", "08-photo-08.jpg", "15 Auburn Rd, Woodstown — photo 8"),
  ],
};
