import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1903-rose-valley-way-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1903-rose-valley-way-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1903-rose-valley-way-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1903-rose-valley-way-ambler",
  title: "1903 Rose Valley Way, Ambler",
  description:
    "1903 Rose Valley Way in Ambler — listing photography for Wendie Steffens, March 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-03",
      source: { system: "hdphotohub", siteId: 493462 },
    },
  ],

  address: "1903 Rose Valley Way, Ambler, PA",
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
    "Photographed for Wendie Steffens's listing in March 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1903 Rose Valley Way, Ambler — photo 1"),
    image("main", "02-photo-02.jpg", "1903 Rose Valley Way, Ambler — photo 2"),
    image("main", "03-photo-03.jpg", "1903 Rose Valley Way, Ambler — photo 3"),
    image("main", "04-photo-04.jpg", "1903 Rose Valley Way, Ambler — photo 4"),
    image("main", "05-photo-05.jpg", "1903 Rose Valley Way, Ambler — photo 5"),
    image("main", "06-photo-06.jpg", "1903 Rose Valley Way, Ambler — photo 6"),
    image("main", "07-photo-07.jpg", "1903 Rose Valley Way, Ambler — photo 7"),
    image("main", "08-photo-08.jpg", "1903 Rose Valley Way, Ambler — photo 8"),
  ],
};
