import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/367-birdsong-way-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/367-birdsong-way-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/367-birdsong-way-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "367-birdsong-way-doylestown",
  title: "367 Birdsong Way, Doylestown",
  description:
    "367 Birdsong Way in Doylestown — listing photography for Clinton Polchan, November 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-18",
      source: { system: "hdphotohub", siteId: 425616 },
    },
  ],

  address: "367 Birdsong Way, Doylestown, PA",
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
    "Photographed for Clinton Polchan's listing in November 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "367 Birdsong Way, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "367 Birdsong Way, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "367 Birdsong Way, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "367 Birdsong Way, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "367 Birdsong Way, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "367 Birdsong Way, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "367 Birdsong Way, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "367 Birdsong Way, Doylestown — photo 8"),
  ],
};
