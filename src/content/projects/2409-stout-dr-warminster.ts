import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2409-stout-dr-warminster";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2409-stout-dr-warminster/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2409-stout-dr-warminster.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2409-stout-dr-warminster",
  title: "2409 Stout Dr, Warminster",
  description:
    "Real estate photography of 2409 Stout Dr, a flexible commercial building with an open warehouse, offices and a drive-in bay in Warminster, PA, listed by Lisa Povlow and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-31",
      source: { system: "hdphotohub", siteId: 1113918 },
    },
  ],

  address: "2409 Stout Dr, Warminster, PA",
  locality: "Warminster, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2409 Stout Dr in September 2023.",
    "The photos show a high-ceilinged warehouse with a roll-up door, a storage mezzanine with shelving, carpeted offices, a restroom and the brick-and-block exterior with a loading bay.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Open warehouse space with high ceilings"),
    image("main", "02-photo-02.jpg", "Warehouse with a roll-up door and concrete floor"),
    image("main", "03-photo-03.jpg", "Storage area with shelving under a low ceiling"),
    image("main", "04-photo-04.jpg", "Carpeted office with drop ceiling lighting"),
    image("main", "05-photo-05.jpg", "Office with blue carpet and a window"),
    image("main", "06-photo-06.jpg", "Restroom with a white sink and toilet"),
    image("main", "07-photo-07.jpg", "Office entrance with filing cabinets"),
    image("main", "08-photo-08.jpg", "Brick-and-block building exterior with a loading door"),
  ],
};
