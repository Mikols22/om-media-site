import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1118-e-willow-grove-ave-glenside";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1118-e-willow-grove-ave-glenside/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1118-e-willow-grove-ave-glenside.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1118-e-willow-grove-ave-glenside",
  title: "1118 E Willow Grove Ave, Glenside",
  description:
    "1118 E Willow Grove Ave in Glenside — listing photography for Team Whetzel, November 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2025",
      date: "2025-11-05",
      source: { system: "hdphotohub", siteId: 2641629 },
    },
  ],

  address: "1118 E Willow Grove Ave, Glenside, PA",
  locality: "Glenside, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Team Whetzel's listing in November 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1118 E Willow Grove Ave, Glenside — photo 1"),
    image("main", "02-photo-02.jpg", "1118 E Willow Grove Ave, Glenside — photo 2"),
    image("main", "03-photo-03.jpg", "1118 E Willow Grove Ave, Glenside — photo 3"),
    image("main", "04-photo-04.jpg", "1118 E Willow Grove Ave, Glenside — photo 4"),
    image("main", "05-photo-05.jpg", "1118 E Willow Grove Ave, Glenside — photo 5"),
    image("main", "06-photo-06.jpg", "1118 E Willow Grove Ave, Glenside — photo 6"),
    image("main", "07-photo-07.jpg", "1118 E Willow Grove Ave, Glenside — photo 7"),
    image("main", "08-photo-08.jpg", "1118 E Willow Grove Ave, Glenside — photo 8"),
  ],
};
