import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8808-1st-ave-stone-harbor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8808-1st-ave-stone-harbor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8808-1st-ave-stone-harbor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8808-1st-ave-stone-harbor",
  title: "8808 1st Ave, Stone Harbor",
  description:
    "8808 1st Ave in Stone Harbor — listing photography for Nicholas Giuffre, May 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-13",
      source: { system: "hdphotohub", siteId: 578058 },
    },
  ],

  address: "8808 1st Ave, Stone Harbor, NJ",
  locality: "Stone Harbor, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nicholas Giuffre",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Nicholas Giuffre's listing in May 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "8808 1st Ave, Stone Harbor — photo 1"),
    image("main", "02-photo-02.jpg", "8808 1st Ave, Stone Harbor — photo 2"),
    image("main", "03-photo-03.jpg", "8808 1st Ave, Stone Harbor — photo 3"),
    image("main", "04-photo-04.jpg", "8808 1st Ave, Stone Harbor — photo 4"),
    image("main", "05-photo-05.jpg", "8808 1st Ave, Stone Harbor — photo 5"),
    image("main", "06-photo-06.jpg", "8808 1st Ave, Stone Harbor — photo 6"),
    image("main", "07-photo-07.jpg", "8808 1st Ave, Stone Harbor — photo 7"),
    image("main", "08-photo-08.jpg", "8808 1st Ave, Stone Harbor — photo 8"),
  ],
};
