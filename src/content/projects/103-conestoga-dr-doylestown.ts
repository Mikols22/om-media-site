import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/103-conestoga-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/103-conestoga-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/103-conestoga-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "103-conestoga-dr-doylestown",
  title: "103 Conestoga Dr, Doylestown",
  description:
    "Real estate photography of 103 Conestoga Dr, a ranch home with an open kitchen and family room and a fenced yard in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-02",
      source: { system: "hdphotohub", siteId: 333303 },
    },
  ],

  address: "103 Conestoga Dr, Doylestown, PA",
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
    "OM Media photographed this Doylestown listing in August 2021. The photos show a tidy ranch with a front lawn, an open kitchen and living space with hardwood floors and a fenced back yard with a shed.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Single-storey ranch home with a front lawn"),
    image("main", "02-photo-02.jpg", "Open living room with hardwood floors and the kitchen beyond"),
    image("main", "03-photo-03.jpg", "Living area with a wood pantry cabinet"),
    image("main", "04-photo-04.jpg", "Kitchen with a breakfast bar, pendant lights and dark appliances"),
    image("main", "05-photo-05.jpg", "Bathroom with a vanity and tub"),
    image("main", "06-photo-06.jpg", "Bedroom with a wall-mounted TV and closet"),
    image("main", "07-photo-07.jpg", "Driveway with a shed and side of the house"),
    image("main", "08-photo-08.jpg", "Fenced back yard with a side path"),
  ],
};
