import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-march-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-march-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-march-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-march-2022",
  title: "A Blue Farmhouse with Barn-Door Details — Doylestown",
  description:
    "Photography of a navy blue new farmhouse-style home with barn doors, a professional range kitchen and a custom walk-in closet in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-21",
      source: { system: "hdphotohub", siteId: 511771 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown home in March 2022.",
    "The photos show a navy exterior with a lantern post, a wide front door, sliding barn doors in the living area, a marble-backsplash kitchen with a gas range and a boutique-style closet.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Navy blue farmhouse-style home with a covered porch and lantern post"),
    image("main", "02-photo-02.jpg", "Wide wood front door open to the street"),
    image("main", "03-photo-03.jpg", "Living area with sliding barn doors and a wood front door"),
    image("main", "04-photo-04.jpg", "Kitchen with a gas range, stainless hood and marble backsplash"),
    image("main", "05-photo-05.jpg", "Mudroom with white built-in cabinets"),
    image("main", "06-photo-06.jpg", "Large windows looking out to a park across the street"),
    image("main", "07-photo-07.jpg", "Walk-in closet with built-in shelving and a chandelier"),
    image("main", "08-photo-08.jpg", "Side of the navy home with a green lawn"),
  ],
};
