import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/291-conway-cir-lower-gwynedd-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/291-conway-cir-lower-gwynedd-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/291-conway-cir-lower-gwynedd-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "291-conway-cir-lower-gwynedd-township",
  title: "291 Conway Cir, Lower Gwynedd Township",
  description:
    "Real estate photography of 291 Conway Cir, a brick-front townhome in Lower Gwynedd Township, PA, listed by Wendie Steffens and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-23",
      source: { system: "hdphotohub", siteId: 868976 },
    },
  ],

  address: "291 Conway Cir, Lower Gwynedd Township, PA",
  locality: "Lower Gwynedd Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 291 Conway Cir in February 2023.",
    "The listing shows a traditional living room with a fireplace and red draperies, a staircase foyer, a sunny dining room, a mint-green bath and a home office.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a fireplace and red swag curtains"),
    image("main", "02-photo-02.jpg", "Foyer with a staircase and view into the living room"),
    image("main", "03-photo-03.jpg", "Two-storey stair hall with a window"),
    image("main", "04-photo-04.jpg", "Dining room with a bay window and wood table"),
    image("main", "05-photo-05.jpg", "Bathroom with mint-green walls and a double vanity"),
    image("main", "06-photo-06.jpg", "Home office with a desk and computer"),
    image("main", "07-photo-07.jpg", "Brick-front entry with a teal door"),
    image("main", "08-photo-08.jpg", "Townhome exterior with a teal front door"),
  ],
};
