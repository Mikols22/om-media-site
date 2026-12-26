import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3290-brookside-drive-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3290-brookside-drive-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3290-brookside-drive-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3290-brookside-drive-furlong",
  title: "3290 Brookside Drive, Furlong",
  description:
    "Real estate photography of 3290 Brookside Drive, a stone-accented townhome with a private deck in Furlong, PA, listed by Beth Danese and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-24",
      source: { system: "hdphotohub", siteId: 873835 },
    },
  ],

  address: "3290 Brookside Drive, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3290 Brookside Drive in February 2023.",
    "The listing shows a stone-front townhome, a bright living room with bay windows, a dining area with a fireplace, a deck facing the trees and updated bathrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-front townhome with a garage in Furlong"),
    image("main", "02-photo-02.jpg", "Living room with bay windows and a leather sofa"),
    image("main", "03-photo-03.jpg", "Dining area with a chandelier and gas fireplace"),
    image("main", "04-photo-04.jpg", "Deck with a dining set and white railing"),
    image("main", "05-photo-05.jpg", "Bathroom with a patterned shower curtain and wood vanity"),
    image("main", "06-photo-06.jpg", "Primary bath with a soaking tub and glass shower"),
    image("main", "07-photo-07.jpg", "Bathroom with a white vanity and glass shower"),
    image("main", "08-photo-08.jpg", "Rear of the townhomes with balconies over the lawn"),
  ],
};
