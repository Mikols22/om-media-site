import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7128-sheaff-ln-fort-washington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7128-sheaff-ln-fort-washington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7128-sheaff-ln-fort-washington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7128-sheaff-ln-fort-washington",
  title: "7128 Sheaff Ln, Fort Washington",
  description:
    "7128 Sheaff Ln in Fort Washington — listing photography for Wendie Steffens, April 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-19",
      source: { system: "hdphotohub", siteId: 932092 },
    },
  ],

  address: "7128 Sheaff Ln, Fort Washington, PA",
  locality: "Fort Washington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Wendie Steffens's listing in April 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "7128 Sheaff Ln, Fort Washington — photo 1"),
    image("main", "02-photo-02.jpg", "7128 Sheaff Ln, Fort Washington — photo 2"),
    image("main", "03-photo-03.jpg", "7128 Sheaff Ln, Fort Washington — photo 3"),
    image("main", "04-photo-04.jpg", "7128 Sheaff Ln, Fort Washington — photo 4"),
    image("main", "05-photo-05.jpg", "7128 Sheaff Ln, Fort Washington — photo 5"),
    image("main", "06-photo-06.jpg", "7128 Sheaff Ln, Fort Washington — photo 6"),
    image("main", "07-photo-07.jpg", "7128 Sheaff Ln, Fort Washington — photo 7"),
    image("main", "08-photo-08.jpg", "7128 Sheaff Ln, Fort Washington — photo 8"),
  ],
};
