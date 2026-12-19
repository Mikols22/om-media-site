import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/270-rocksville-rd-holland";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/270-rocksville-rd-holland/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/270-rocksville-rd-holland.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "270-rocksville-rd-holland",
  title: "270 Rocksville Rd, Holland",
  description:
    "270 Rocksville Rd in Holland — listing photography for Lisa Povlow, July 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2025",
      date: "2025-07-08",
      source: { system: "hdphotohub", siteId: 2350304 },
    },
  ],

  address: "270 Rocksville Rd, Holland, PA",
  locality: "Holland, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Lisa Povlow's listing in July 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "270 Rocksville Rd, Holland — photo 1"),
    image("main", "02-photo-02.jpg", "270 Rocksville Rd, Holland — photo 2"),
    image("main", "03-photo-03.jpg", "270 Rocksville Rd, Holland — photo 3"),
    image("main", "04-photo-04.jpg", "270 Rocksville Rd, Holland — photo 4"),
    image("main", "05-photo-05.jpg", "270 Rocksville Rd, Holland — photo 5"),
    image("main", "06-photo-06.jpg", "270 Rocksville Rd, Holland — photo 6"),
    image("main", "07-photo-07.jpg", "270 Rocksville Rd, Holland — photo 7"),
    image("main", "08-photo-08.jpg", "270 Rocksville Rd, Holland — photo 8"),
  ],
};
