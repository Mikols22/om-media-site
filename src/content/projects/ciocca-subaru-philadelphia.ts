import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/ciocca-subaru-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/ciocca-subaru-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/ciocca-subaru-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "ciocca-subaru-philadelphia",
  title: "Ciocca Subaru of Philadelphia",
  description:
    "Commercial construction photography of Ciocca Subaru of Philadelphia, built by Lutter, Inc., showing the building beside the expressway with the Center City skyline, the showroom and the multi-storey glass-walled service and storage floors, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-04",
      source: { system: "hdphotohub", siteId: 989344 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lutter, Inc.",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed Ciocca Subaru of Philadelphia for Lutter, Inc. in June 2023.",
    "The photos capture the dealership from the air against the skyline, a bright showroom, a vast service floor and soaring glass walls lined with vehicle storage racks.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the dealership beside the expressway and skyline"),
    image("main", "02-photo-02.jpg", "Aerial view of the building and highway traffic"),
    image("main", "03-photo-03.jpg", "Aerial view over the city toward the skyline"),
    image("main", "04-photo-04.jpg", "Showroom with vehicle on display and seating"),
    image("main", "05-photo-05.jpg", "Open service floor with lighting"),
    image("main", "06-photo-06.jpg", "Glass-walled multi-storey vehicle storage"),
    image("main", "07-photo-07.jpg", "Vehicle storage racks behind a glass façade"),
    image("main", "08-photo-08.jpg", "Service bays with lifts and vehicles"),
  ],
};
