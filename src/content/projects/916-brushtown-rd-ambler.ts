import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/916-brushtown-rd-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/916-brushtown-rd-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/916-brushtown-rd-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "916-brushtown-rd-ambler",
  title: "916 Brushtown Rd, Ambler",
  description:
    "916 Brushtown Rd in Ambler — listing photography for Wendie Steffens, September 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-16",
      source: { system: "hdphotohub", siteId: 337946 },
    },
  ],

  address: "916 Brushtown Rd, Ambler, PA",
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
    "Photographed for Wendie Steffens's listing in September 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "916 Brushtown Rd, Ambler — photo 1"),
    image("main", "02-photo-02.jpg", "916 Brushtown Rd, Ambler — photo 2"),
    image("main", "03-photo-03.jpg", "916 Brushtown Rd, Ambler — photo 3"),
    image("main", "04-photo-04.jpg", "916 Brushtown Rd, Ambler — photo 4"),
    image("main", "05-photo-05.jpg", "916 Brushtown Rd, Ambler — photo 5"),
    image("main", "06-photo-06.jpg", "916 Brushtown Rd, Ambler — photo 6"),
    image("main", "07-photo-07.jpg", "916 Brushtown Rd, Ambler — photo 7"),
    image("main", "08-photo-08.jpg", "916 Brushtown Rd, Ambler — photo 8"),
  ],
};
