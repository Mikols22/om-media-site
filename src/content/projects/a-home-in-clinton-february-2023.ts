import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-clinton-february-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-clinton-february-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-clinton-february-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-clinton-february-2023",
  title: "A Bright Townhome — Clinton",
  description:
    "Real estate photography of a townhome in Clinton, NJ, with open living spaces, a wood kitchen and modern vessel-sink baths, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-21",
      source: { system: "hdphotohub", siteId: 863372 },
    },
  ],

  locality: "Clinton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Clinton townhome in February 2023.",
    "The photos show light-filled rooms with new carpet, a kitchen with wood cabinets and black appliances, baths with vessel sinks and the community exterior.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a ceiling fan and sliding door"),
    image("main", "02-photo-02.jpg", "Side of the townhome with siding and steps"),
    image("main", "03-photo-03.jpg", "Open living area with a pass-through and railing"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and black appliances"),
    image("main", "05-photo-05.jpg", "Room with carpet and a window"),
    image("main", "06-photo-06.jpg", "Bathroom with a vessel sink and shower"),
    image("main", "07-photo-07.jpg", "Bathroom with a vessel sink and white vanity"),
    image("main", "08-photo-08.jpg", "Townhome community exterior"),
  ],
};
