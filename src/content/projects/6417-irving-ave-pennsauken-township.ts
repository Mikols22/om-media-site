import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6417-irving-ave-pennsauken-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6417-irving-ave-pennsauken-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6417-irving-ave-pennsauken-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6417-irving-ave-pennsauken-township",
  title: "6417 Irving Ave, Pennsauken Township",
  description:
    "6417 Irving Ave in Pennsauken Township — listing photography for Charlie Rushing, February 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-16",
      source: { system: "hdphotohub", siteId: 1980219 },
    },
  ],

  address: "6417 Irving Ave, Pennsauken Township, NJ",
  locality: "Pennsauken Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Charlie Rushing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Charlie Rushing's listing in February 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "6417 Irving Ave, Pennsauken Township — photo 1"),
    image("main", "02-photo-02.jpg", "6417 Irving Ave, Pennsauken Township — photo 2"),
    image("main", "03-photo-03.jpg", "6417 Irving Ave, Pennsauken Township — photo 3"),
    image("main", "04-photo-04.jpg", "6417 Irving Ave, Pennsauken Township — photo 4"),
    image("main", "05-photo-05.jpg", "6417 Irving Ave, Pennsauken Township — photo 5"),
    image("main", "06-photo-06.jpg", "6417 Irving Ave, Pennsauken Township — photo 6"),
    image("main", "07-photo-07.jpg", "6417 Irving Ave, Pennsauken Township — photo 7"),
    image("main", "08-photo-08.jpg", "6417 Irving Ave, Pennsauken Township — photo 8"),
  ],
};
