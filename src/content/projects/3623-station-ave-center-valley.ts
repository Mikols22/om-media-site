import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3623-station-ave-center-valley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3623-station-ave-center-valley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3623-station-ave-center-valley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3623-station-ave-center-valley",
  title: "3623 Station Ave, Center Valley",
  description:
    "3623 Station Ave in Center Valley — listing photography for Katie Werner, September 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-28",
      source: { system: "hdphotohub", siteId: 1152382 },
    },
  ],

  address: "3623 Station Ave, Center Valley, PA",
  locality: "Center Valley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katie Werner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Katie Werner's listing in September 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "3623 Station Ave, Center Valley — photo 1"),
    image("main", "02-photo-02.jpg", "3623 Station Ave, Center Valley — photo 2"),
    image("main", "03-photo-03.jpg", "3623 Station Ave, Center Valley — photo 3"),
    image("main", "04-photo-04.jpg", "3623 Station Ave, Center Valley — photo 4"),
    image("main", "05-photo-05.jpg", "3623 Station Ave, Center Valley — photo 5"),
    image("main", "06-photo-06.jpg", "3623 Station Ave, Center Valley — photo 6"),
    image("main", "07-photo-07.jpg", "3623 Station Ave, Center Valley — photo 7"),
    image("main", "08-photo-08.jpg", "3623 Station Ave, Center Valley — photo 8"),
  ],
};
