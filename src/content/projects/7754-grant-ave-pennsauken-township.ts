import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7754-grant-ave-pennsauken-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7754-grant-ave-pennsauken-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7754-grant-ave-pennsauken-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7754-grant-ave-pennsauken-township",
  title: "7754 Grant Ave, Pennsauken Township",
  description:
    "7754 Grant Ave in Pennsauken Township — listing photography for Juliana Martell, July 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-20",
      source: { system: "hdphotohub", siteId: 1048045 },
    },
  ],

  address: "7754 Grant Ave, Pennsauken Township, NJ",
  locality: "Pennsauken Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Juliana Martell's listing in July 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "7754 Grant Ave, Pennsauken Township — photo 1"),
    image("main", "02-photo-02.jpg", "7754 Grant Ave, Pennsauken Township — photo 2"),
    image("main", "03-photo-03.jpg", "7754 Grant Ave, Pennsauken Township — photo 3"),
    image("main", "04-photo-04.jpg", "7754 Grant Ave, Pennsauken Township — photo 4"),
    image("main", "05-photo-05.jpg", "7754 Grant Ave, Pennsauken Township — photo 5"),
    image("main", "06-photo-06.jpg", "7754 Grant Ave, Pennsauken Township — photo 6"),
    image("main", "07-photo-07.jpg", "7754 Grant Ave, Pennsauken Township — photo 7"),
    image("main", "08-photo-08.jpg", "7754 Grant Ave, Pennsauken Township — photo 8"),
  ],
};
