import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6615-greenhill-rd-lumberville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6615-greenhill-rd-lumberville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6615-greenhill-rd-lumberville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6615-greenhill-rd-lumberville",
  title: "6615 Greenhill Rd, Lumberville",
  description:
    "Real estate photography of 6615 Greenhill Rd, a white farmhouse with a pool and Delaware River views in Lumberville, PA, listed by Beth Danese and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-07",
      source: { system: "hdphotohub", siteId: 359057 },
    },
  ],

  address: "6615 Greenhill Rd, Lumberville, PA",
  locality: "Lumberville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Lumberville listing in September 2021. Highlights include sweeping river-valley views, a sleek pool, a black-and-white modern farmhouse interior and a tiled walk-in shower.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White farmhouse with a covered front porch among mature trees"),
    image("main", "02-photo-02.jpg", "Aerial view of the Delaware River winding through the valley"),
    image("main", "03-photo-03.jpg", "Aerial view of the home with its rectangular pool and gardens"),
    image("main", "04-photo-04.jpg", "Dining room with a modern chandelier and black-framed doors"),
    image("main", "05-photo-05.jpg", "Living room with white sofas, blue pillows and black window frames"),
    image("main", "06-photo-06.jpg", "Bedroom with a vaulted ceiling, chandelier and black-framed doors"),
    image("main", "07-photo-07.jpg", "Walk-in shower with white subway tile and brass fixtures"),
    image("main", "08-photo-08.jpg", "Front of the farmhouse and attached garage under bare branches"),
  ],
};
