import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/631-cricket-ave-glenside";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/631-cricket-ave-glenside/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/631-cricket-ave-glenside.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "631-cricket-ave-glenside",
  title: "631 Cricket Ave, Glenside",
  description:
    "631 Cricket Ave in Glenside — listing photography for Katy Keyes, July 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-19",
      source: { system: "hdphotohub", siteId: 1051709 },
    },
  ],

  address: "631 Cricket Ave, Glenside, PA",
  locality: "Glenside, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katy Keyes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Katy Keyes's listing in July 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "631 Cricket Ave, Glenside — photo 1"),
    image("main", "02-photo-02.jpg", "631 Cricket Ave, Glenside — photo 2"),
    image("main", "03-photo-03.jpg", "631 Cricket Ave, Glenside — photo 3"),
    image("main", "04-photo-04.jpg", "631 Cricket Ave, Glenside — photo 4"),
    image("main", "05-photo-05.jpg", "631 Cricket Ave, Glenside — photo 5"),
    image("main", "06-photo-06.jpg", "631 Cricket Ave, Glenside — photo 6"),
    image("main", "07-photo-07.jpg", "631 Cricket Ave, Glenside — photo 7"),
    image("main", "08-photo-08.jpg", "631 Cricket Ave, Glenside — photo 8"),
  ],
};
