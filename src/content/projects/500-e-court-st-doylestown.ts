import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/500-e-court-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/500-e-court-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/500-e-court-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "500-e-court-st-doylestown",
  title: "500 E Court St, Doylestown",
  description:
    "Real estate photography of 500 E Court St, a shingle-style home with a sunny living room and a wood kitchen in Doylestown, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-11",
      source: { system: "hdphotohub", siteId: 1082923 },
    },
  ],

  address: "500 E Court St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 500 E Court St in August 2023.",
    "The photos show an aerial view of the grey shingle-style home among trees, a living room with a wall of windows, a wood kitchen, the backyard lawn, bedrooms with ceiling fans, a finished lower level and a workshop.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of a grey shingle-style home among trees"),
    image("main", "02-photo-02.jpg", "Living room with a wall of windows and a leather sofa"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and an island"),
    image("main", "04-photo-04.jpg", "Rear of the home with a green lawn"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan and tray ceiling"),
    image("main", "06-photo-06.jpg", "Bedroom with soft green walls and a ceiling fan"),
    image("main", "07-photo-07.jpg", "Finished lower level with a sofa and television"),
    image("main", "08-photo-08.jpg", "Workshop with shelving and tools"),
  ],
};
