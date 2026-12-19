import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/97-stenton-ave-plymouth-meeting";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/97-stenton-ave-plymouth-meeting/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/97-stenton-ave-plymouth-meeting.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "97-stenton-ave-plymouth-meeting",
  title: "97 Stenton Ave, Plymouth Meeting",
  description:
    "97 Stenton Ave in Plymouth Meeting — listing photography for Wendie Steffens, April 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-21",
      source: { system: "hdphotohub", siteId: 2152161 },
    },
  ],

  address: "97 Stenton Ave, Plymouth Meeting, PA",
  locality: "Plymouth Meeting, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Wendie Steffens's listing in April 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "97 Stenton Ave, Plymouth Meeting — photo 1"),
    image("main", "02-photo-02.jpg", "97 Stenton Ave, Plymouth Meeting — photo 2"),
    image("main", "03-photo-03.jpg", "97 Stenton Ave, Plymouth Meeting — photo 3"),
    image("main", "04-photo-04.jpg", "97 Stenton Ave, Plymouth Meeting — photo 4"),
    image("main", "05-photo-05.jpg", "97 Stenton Ave, Plymouth Meeting — photo 5"),
    image("main", "06-photo-06.jpg", "97 Stenton Ave, Plymouth Meeting — photo 6"),
    image("main", "07-photo-07.jpg", "97 Stenton Ave, Plymouth Meeting — photo 7"),
    image("main", "08-photo-08.jpg", "97 Stenton Ave, Plymouth Meeting — photo 8"),
  ],
};
