import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2000-lincoln-ave-phoenixville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2000-lincoln-ave-phoenixville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2000-lincoln-ave-phoenixville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2000-lincoln-ave-phoenixville",
  title: "2000 Lincoln Ave, Phoenixville",
  description:
    "2000 Lincoln Ave in Phoenixville — listing photography for Ryan Cortez, December 2020.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2020",
      date: "2020-12-07",
      source: { system: "hdphotohub", siteId: 184879 },
    },
  ],

  address: "2000 Lincoln Ave, Phoenixville, PA",
  locality: "Phoenixville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ryan Cortez's listing in December 2020: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2000 Lincoln Ave, Phoenixville — photo 1"),
    image("main", "02-photo-02.jpg", "2000 Lincoln Ave, Phoenixville — photo 2"),
    image("main", "03-photo-03.jpg", "2000 Lincoln Ave, Phoenixville — photo 3"),
    image("main", "04-photo-04.jpg", "2000 Lincoln Ave, Phoenixville — photo 4"),
    image("main", "05-photo-05.jpg", "2000 Lincoln Ave, Phoenixville — photo 5"),
    image("main", "06-photo-06.jpg", "2000 Lincoln Ave, Phoenixville — photo 6"),
    image("main", "07-photo-07.jpg", "2000 Lincoln Ave, Phoenixville — photo 7"),
    image("main", "08-photo-08.jpg", "2000 Lincoln Ave, Phoenixville — photo 8"),
  ],
};
