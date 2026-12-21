import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3938-miriam-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3938-miriam-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3938-miriam-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3938-miriam-dr-doylestown",
  title: "3938 Miriam Dr, Doylestown",
  description:
    "Real estate photography of 3938 Miriam Dr, a colonial with a three-car garage, a light wood kitchen and a broad lawn in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-03",
      source: { system: "hdphotohub", siteId: 2170385 },
    },
  ],

  address: "3938 Miriam Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3938 Miriam Dr in Doylestown in May 2025.",
    "The photos show the colonial and three-car garage, a laundry room, a light wood kitchen, a walk-in closet, a home office and a dining area beside the kitchen.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a three-car garage and front lawn"),
    image("main", "02-photo-02.jpg", "Laundry room with washer, dryer and shelving"),
    image("main", "03-photo-03.jpg", "Kitchen with light wood cabinets and tile floor"),
    image("main", "04-photo-04.jpg", "Walk-in closet with hanging clothes"),
    image("main", "05-photo-05.jpg", "Home office with a desk, patterned rug and futon"),
    image("main", "06-photo-06.jpg", "Rear of the home across a wide green lawn"),
    image("main", "07-photo-07.jpg", "Side of the home with a screened porch and driveway"),
    image("main", "08-photo-08.jpg", "Dining area with a wood table beside the kitchen"),
  ],
};
