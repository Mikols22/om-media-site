import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/241-line-rd-malvern";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/241-line-rd-malvern/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/241-line-rd-malvern.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "241-line-rd-malvern",
  title: "241 Line Rd, Malvern",
  description:
    "241 Line Rd in Malvern — listing photography for Kim Whetzel, July 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2025",
      date: "2025-07-03",
      source: { system: "hdphotohub", siteId: 2333429 },
    },
  ],

  address: "241 Line Rd, Malvern, PA",
  locality: "Malvern, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Kim Whetzel's listing in July 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "241 Line Rd, Malvern — photo 1"),
    image("main", "02-photo-02.jpg", "241 Line Rd, Malvern — photo 2"),
    image("main", "03-photo-03.jpg", "241 Line Rd, Malvern — photo 3"),
    image("main", "04-photo-04.jpg", "241 Line Rd, Malvern — photo 4"),
    image("main", "05-photo-05.jpg", "241 Line Rd, Malvern — photo 5"),
    image("main", "06-photo-06.jpg", "241 Line Rd, Malvern — photo 6"),
    image("main", "07-photo-07.jpg", "241 Line Rd, Malvern — photo 7"),
    image("main", "08-photo-08.jpg", "241 Line Rd, Malvern — photo 8"),
  ],
};
