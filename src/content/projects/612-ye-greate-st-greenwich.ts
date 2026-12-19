import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/612-ye-greate-st-greenwich";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/612-ye-greate-st-greenwich/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/612-ye-greate-st-greenwich.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "612-ye-greate-st-greenwich",
  title: "612 Ye Greate St, Greenwich",
  description:
    "612 Ye Greate St in Greenwich — listing photography for Juliana Martell, March 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-19",
      source: { system: "hdphotohub", siteId: 1371289 },
    },
  ],

  address: "612 Ye Greate St, Greenwich, NJ",
  locality: "Greenwich, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Juliana Martell's listing in March 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "612 Ye Greate St, Greenwich — photo 1"),
    image("main", "02-photo-02.jpg", "612 Ye Greate St, Greenwich — photo 2"),
    image("main", "03-photo-03.jpg", "612 Ye Greate St, Greenwich — photo 3"),
    image("main", "04-photo-04.jpg", "612 Ye Greate St, Greenwich — photo 4"),
    image("main", "05-photo-05.jpg", "612 Ye Greate St, Greenwich — photo 5"),
    image("main", "06-photo-06.jpg", "612 Ye Greate St, Greenwich — photo 6"),
    image("main", "07-photo-07.jpg", "612 Ye Greate St, Greenwich — photo 7"),
    image("main", "08-photo-08.jpg", "612 Ye Greate St, Greenwich — photo 8"),
  ],
};
