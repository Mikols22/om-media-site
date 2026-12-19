import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/388-w-oakland-ave-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/388-w-oakland-ave-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/388-w-oakland-ave-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "388-w-oakland-ave-doylestown",
  title: "388 W Oakland Ave, Doylestown",
  description:
    "388 W Oakland Ave in Doylestown — listing photography for Clinton Polchan, April 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-18",
      source: { system: "hdphotohub", siteId: 2129557 },
    },
    {
      id: "s1106809",
      label: "August 2023",
      date: "2023-08-30",
      source: { system: "hdphotohub", siteId: 1106809 },
    },
  ],

  address: "388 W Oakland Ave, Doylestown, PA",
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
    image("main", "01-photo-01.jpg", "388 W Oakland Ave, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "388 W Oakland Ave, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "388 W Oakland Ave, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "388 W Oakland Ave, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "388 W Oakland Ave, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "388 W Oakland Ave, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "388 W Oakland Ave, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "388 W Oakland Ave, Doylestown — photo 8"),
    image("s1106809", "01-photo-01.jpg", "388 W Oakland Ave, Doylestown — photo 1"),
    image("s1106809", "02-photo-02.jpg", "388 W Oakland Ave, Doylestown — photo 2"),
    image("s1106809", "03-photo-03.jpg", "388 W Oakland Ave, Doylestown — photo 3"),
    image("s1106809", "04-photo-04.jpg", "388 W Oakland Ave, Doylestown — photo 4"),
    image("s1106809", "05-photo-05.jpg", "388 W Oakland Ave, Doylestown — photo 5"),
    image("s1106809", "06-photo-06.jpg", "388 W Oakland Ave, Doylestown — photo 6"),
    image("s1106809", "07-photo-07.jpg", "388 W Oakland Ave, Doylestown — photo 7"),
    image("s1106809", "08-photo-08.jpg", "388 W Oakland Ave, Doylestown — photo 8"),
  ],
};
