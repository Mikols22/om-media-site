import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/276-w-mt-pleasant-ave-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/276-w-mt-pleasant-ave-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/276-w-mt-pleasant-ave-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "276-w-mt-pleasant-ave-ambler",
  title: "276 W Mt Pleasant Ave, Ambler",
  description:
    "276 W Mt Pleasant Ave in Ambler — listing photography for Wendie Steffens, January 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-07",
      source: { system: "hdphotohub", siteId: 194169 },
    },
  ],

  address: "276 W Mt Pleasant Ave, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Wendie Steffens's listing in January 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "276 W Mt Pleasant Ave, Ambler — photo 1"),
    image("main", "02-photo-02.jpg", "276 W Mt Pleasant Ave, Ambler — photo 2"),
    image("main", "03-photo-03.jpg", "276 W Mt Pleasant Ave, Ambler — photo 3"),
    image("main", "04-photo-04.jpg", "276 W Mt Pleasant Ave, Ambler — photo 4"),
    image("main", "05-photo-05.jpg", "276 W Mt Pleasant Ave, Ambler — photo 5"),
    image("main", "06-photo-06.jpg", "276 W Mt Pleasant Ave, Ambler — photo 6"),
    image("main", "07-photo-07.jpg", "276 W Mt Pleasant Ave, Ambler — photo 7"),
    image("main", "08-photo-08.jpg", "276 W Mt Pleasant Ave, Ambler — photo 8"),
  ],
};
