import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/meadow-rd-west-windsor-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/meadow-rd-west-windsor-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/meadow-rd-west-windsor-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "meadow-rd-west-windsor-township",
  title: "Meadow Rd, West Windsor Township",
  description:
    "Meadow Rd in West Windsor Township — listing photography for Janet Stefandl-Compass, March 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-04",
      source: { system: "hdphotohub", siteId: 1332622 },
    },
  ],

  address: "Meadow Rd, West Windsor Township, NJ",
  locality: "West Windsor Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Janet Stefandl-Compass",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Janet Stefandl-Compass's listing in March 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Meadow Rd, West Windsor Township — photo 1"),
    image("main", "02-photo-02.jpg", "Meadow Rd, West Windsor Township — photo 2"),
    image("main", "03-photo-03.jpg", "Meadow Rd, West Windsor Township — photo 3"),
    image("main", "04-photo-04.jpg", "Meadow Rd, West Windsor Township — photo 4"),
    image("main", "05-photo-05.jpg", "Meadow Rd, West Windsor Township — photo 5"),
    image("main", "06-photo-06.jpg", "Meadow Rd, West Windsor Township — photo 6"),
    image("main", "07-photo-07.jpg", "Meadow Rd, West Windsor Township — photo 7"),
    image("main", "08-photo-08.jpg", "Meadow Rd, West Windsor Township — photo 8"),
  ],
};
