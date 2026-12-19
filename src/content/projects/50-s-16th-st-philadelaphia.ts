import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/50-s-16th-st-philadelaphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/50-s-16th-st-philadelaphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/50-s-16th-st-philadelaphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "50-s-16th-st-philadelaphia",
  title: "50 S. 16th St., Philadelaphia",
  description:
    "50 S. 16th St. in Philadelaphia — listing photography for Reda Akbil-Compass, March 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-04",
      source: { system: "hdphotohub", siteId: 1345358 },
    },
  ],

  address: "50 S. 16th St., Philadelaphia, PA",
  locality: "Philadelaphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Reda Akbil-Compass",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Reda Akbil-Compass's listing in March 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "50 S. 16th St., Philadelaphia — photo 1"),
    image("main", "02-photo-02.jpg", "50 S. 16th St., Philadelaphia — photo 2"),
    image("main", "03-photo-03.jpg", "50 S. 16th St., Philadelaphia — photo 3"),
    image("main", "04-photo-04.jpg", "50 S. 16th St., Philadelaphia — photo 4"),
    image("main", "05-photo-05.jpg", "50 S. 16th St., Philadelaphia — photo 5"),
    image("main", "06-photo-06.jpg", "50 S. 16th St., Philadelaphia — photo 6"),
    image("main", "07-photo-07.jpg", "50 S. 16th St., Philadelaphia — photo 7"),
    image("main", "08-photo-08.jpg", "50 S. 16th St., Philadelaphia — photo 8"),
  ],
};
