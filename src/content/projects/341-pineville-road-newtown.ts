import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/341-pineville-road-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/341-pineville-road-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/341-pineville-road-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "341-pineville-road-newtown",
  title: "341 Pineville Road, Newtown",
  description:
    "341 Pineville Road in Newtown — listing photography for Christine Manion, November 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-02",
      source: { system: "hdphotohub", siteId: 1188233 },
    },
  ],

  address: "341 Pineville Road, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Christine Manion",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Christine Manion's listing in November 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "341 Pineville Road, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "341 Pineville Road, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "341 Pineville Road, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "341 Pineville Road, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "341 Pineville Road, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "341 Pineville Road, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "341 Pineville Road, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "341 Pineville Road, Newtown — photo 8"),
  ],
};
