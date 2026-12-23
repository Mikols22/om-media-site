import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/67-sunset-drive-richboro";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/67-sunset-drive-richboro/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/67-sunset-drive-richboro.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "67-sunset-drive-richboro",
  title: "67 Sunset Drive, Richboro",
  description:
    "Real estate photography of 67 Sunset Drive, a home with a fireplace, home office and stone patio with a pond in Richboro, PA, listed by Beth Danese and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-12",
      source: { system: "hdphotohub", siteId: 1303052 },
    },
  ],

  address: "67 Sunset Drive, Richboro, PA",
  locality: "Richboro, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 67 Sunset Drive in February 2024.",
    "The photos show a home beneath mature trees, a living room with a fireplace and leather sectional, a breakfast nook, a home office, a refreshed bath and a backyard with a flagstone patio and a garden pond.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with mature trees and a front lawn"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace and leather sectional"),
    image("main", "03-photo-03.jpg", "Breakfast nook beside the kitchen"),
    image("main", "04-photo-04.jpg", "Home office with French doors"),
    image("main", "05-photo-05.jpg", "Bathroom with a wood vanity and framed mirror"),
    image("main", "06-photo-06.jpg", "Office with a desk beneath a window"),
    image("main", "07-photo-07.jpg", "Flagstone patio behind the home"),
    image("main", "08-photo-08.jpg", "Garden pond and patio under a large tree"),
  ],
};
