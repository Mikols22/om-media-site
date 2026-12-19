import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/31-orange-ave-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/31-orange-ave-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/31-orange-ave-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "31-orange-ave-ambler",
  title: "31 Orange Ave, Ambler",
  description:
    "31 Orange Ave in Ambler — listing photography for Katy Keyes, November 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-03",
      source: { system: "hdphotohub", siteId: 409751 },
    },
  ],

  address: "31 Orange Ave, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katy Keyes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Katy Keyes's listing in November 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "31 Orange Ave, Ambler — photo 1"),
    image("main", "02-photo-02.jpg", "31 Orange Ave, Ambler — photo 2"),
    image("main", "03-photo-03.jpg", "31 Orange Ave, Ambler — photo 3"),
    image("main", "04-photo-04.jpg", "31 Orange Ave, Ambler — photo 4"),
    image("main", "05-photo-05.jpg", "31 Orange Ave, Ambler — photo 5"),
    image("main", "06-photo-06.jpg", "31 Orange Ave, Ambler — photo 6"),
    image("main", "07-photo-07.jpg", "31 Orange Ave, Ambler — photo 7"),
    image("main", "08-photo-08.jpg", "31 Orange Ave, Ambler — photo 8"),
  ],
};
