import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-bryn-mawr-january-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-bryn-mawr-january-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-bryn-mawr-january-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-bryn-mawr-january-2023",
  title: "A Bright Condo with Amenities — Bryn Mawr",
  description:
    "Real estate photography of a condo in Bryn Mawr, PA, with a blue-accented kitchen, an open living room and a building fitness room, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-26",
      source: { system: "hdphotohub", siteId: 846256 },
    },
  ],

  locality: "Bryn Mawr, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Bryn Mawr condo in January 2023.",
    "The photos show the building exterior, a kitchen with blue cabinetry, an open living and dining space, a bedroom, a white bath, in-unit laundry and a fitness room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Condominium building under a blue sky in Bryn Mawr"),
    image("main", "02-photo-02.jpg", "Kitchen with blue cabinets and colourful wall art"),
    image("main", "03-photo-03.jpg", "Dining table and living room with hardwood floors"),
    image("main", "04-photo-04.jpg", "Bedroom with a dark wood bed and patterned art"),
    image("main", "05-photo-05.jpg", "Bathroom with a white vanity and toilet"),
    image("main", "06-photo-06.jpg", "Room with white walls and doors"),
    image("main", "07-photo-07.jpg", "Laundry closet with a washer and dryer"),
    image("main", "08-photo-08.jpg", "Fitness room with exercise balls and mirrors"),
  ],
};
