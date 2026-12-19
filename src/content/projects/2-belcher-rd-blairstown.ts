import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2-belcher-rd-blairstown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2-belcher-rd-blairstown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2-belcher-rd-blairstown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2-belcher-rd-blairstown",
  title: "2 Belcher Rd, Blairstown",
  description:
    "2 Belcher Rd in Blairstown — listing photography for Evelyn Tilney, March 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-16",
      source: { system: "hdphotohub", siteId: 507690 },
    },
  ],

  address: "2 Belcher Rd, Blairstown, NJ",
  locality: "Blairstown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Evelyn Tilney",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Evelyn Tilney's listing in March 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2 Belcher Rd, Blairstown — photo 1"),
    image("main", "02-photo-02.jpg", "2 Belcher Rd, Blairstown — photo 2"),
    image("main", "03-photo-03.jpg", "2 Belcher Rd, Blairstown — photo 3"),
    image("main", "04-photo-04.jpg", "2 Belcher Rd, Blairstown — photo 4"),
    image("main", "05-photo-05.jpg", "2 Belcher Rd, Blairstown — photo 5"),
    image("main", "06-photo-06.jpg", "2 Belcher Rd, Blairstown — photo 6"),
    image("main", "07-photo-07.jpg", "2 Belcher Rd, Blairstown — photo 7"),
    image("main", "08-photo-08.jpg", "2 Belcher Rd, Blairstown — photo 8"),
  ],
};
