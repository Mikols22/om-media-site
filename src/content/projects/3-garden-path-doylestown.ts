import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3-garden-path-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3-garden-path-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3-garden-path-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3-garden-path-doylestown",
  title: "3 Garden Path, Doylestown",
  description:
    "Real estate photography of 3 Garden Path, a home with a rear deck and countryside views in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-17",
      source: { system: "hdphotohub", siteId: 593832 },
    },
  ],

  address: "3 Garden Path, Doylestown, PA",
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
    "OM Media photographed 3 Garden Path in June 2022.",
    "The photos show the home among mature trees, an elegant living room, a sage-green laundry, a family room with a breakfast table, a tiled shower, a dining area and a view over rolling farmland.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home among mature trees and lawn"),
    image("main", "02-photo-02.jpg", "Living room with columns and traditional furnishings"),
    image("main", "03-photo-03.jpg", "Laundry room with sage-green cabinets"),
    image("main", "04-photo-04.jpg", "Family room with a leather sofa and breakfast table"),
    image("main", "05-photo-05.jpg", "Bathroom with a tiled glass shower"),
    image("main", "06-photo-06.jpg", "Dining area with a chandelier"),
    image("main", "07-photo-07.jpg", "Rear of the home with a deck and chimney"),
    image("main", "08-photo-08.jpg", "Aerial view of rolling farmland"),
  ],
};
