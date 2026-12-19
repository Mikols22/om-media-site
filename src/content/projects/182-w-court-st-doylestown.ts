import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/182-w-court-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/182-w-court-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/182-w-court-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "182-w-court-st-doylestown",
  title: "182 W Court St, Doylestown",
  description:
    "182 W Court St in Doylestown — listing photography for Clinton Polchan, October 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2025",
      date: "2025-10-31",
      source: { system: "hdphotohub", siteId: 2627671 },
    },
    {
      id: "s819781",
      label: "December 2022",
      date: "2022-12-19",
      source: { system: "hdphotohub", siteId: 819781 },
    },
  ],

  address: "182 W Court St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Clinton Polchan's listing in October 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "182 W Court St, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "182 W Court St, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "182 W Court St, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "182 W Court St, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "182 W Court St, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "182 W Court St, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "182 W Court St, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "182 W Court St, Doylestown — photo 8"),
    image("s819781", "01-photo-01.jpg", "182 W Court St, Doylestown — photo 1"),
    image("s819781", "02-photo-02.jpg", "182 W Court St, Doylestown — photo 2"),
    image("s819781", "03-photo-03.jpg", "182 W Court St, Doylestown — photo 3"),
    image("s819781", "04-photo-04.jpg", "182 W Court St, Doylestown — photo 4"),
    image("s819781", "05-photo-05.jpg", "182 W Court St, Doylestown — photo 5"),
    image("s819781", "06-photo-06.jpg", "182 W Court St, Doylestown — photo 6"),
    image("s819781", "07-photo-07.jpg", "182 W Court St, Doylestown — photo 7"),
    image("s819781", "08-photo-08.jpg", "182 W Court St, Doylestown — photo 8"),
  ],
};
