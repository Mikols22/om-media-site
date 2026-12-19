import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/277-w-oakland-ave-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/277-w-oakland-ave-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/277-w-oakland-ave-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "277-w-oakland-ave-doylestown",
  title: "277 W Oakland Ave, Doylestown",
  description:
    "277 W Oakland Ave in Doylestown — listing photography for Clinton Polchan, April 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-18",
      source: { system: "hdphotohub", siteId: 2129529 },
    },
  ],

  address: "277 W Oakland Ave, Doylestown, PA",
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
    "Photographed for Clinton Polchan's listing in April 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "277 W Oakland Ave, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "277 W Oakland Ave, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "277 W Oakland Ave, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "277 W Oakland Ave, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "277 W Oakland Ave, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "277 W Oakland Ave, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "277 W Oakland Ave, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "277 W Oakland Ave, Doylestown — photo 8"),
  ],
};
