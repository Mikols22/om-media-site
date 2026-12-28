import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1355-e-columbia-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1355-e-columbia-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1355-e-columbia-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1355-e-columbia-ave-philadelphia",
  title: "1355 E Columbia Ave, Philadelphia",
  description:
    "Real estate photography of 1355 E Columbia Ave, a modern rowhome with exposed brick and a private patio in Fishtown, Philadelphia, PA, listed by Kurt Marhefka and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-06",
      source: { system: "hdphotohub", siteId: 601777 },
    },
  ],

  address: "1355 E Columbia Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1355 E Columbia Ave in June 2022.",
    "The photos show a three-story rowhome, an exposed-brick living room with a yellow door, a sculptural light fixture, skylit bedrooms, a laundry, a home gym and a cedar-fenced patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Three-story rowhome on a city street"),
    image("main", "02-photo-02.jpg", "Living room with exposed brick and a yellow door"),
    image("main", "03-photo-03.jpg", "Modern brass light fixture"),
    image("main", "04-photo-04.jpg", "Bedroom with a skylight and ceiling fan"),
    image("main", "05-photo-05.jpg", "Bedroom with hardwood floors and a ceiling fan"),
    image("main", "06-photo-06.jpg", "Laundry closet with a front-loading washer and dryer"),
    image("main", "07-photo-07.jpg", "Home gym with a wall-mounted fitness screen"),
    image("main", "08-photo-08.jpg", "Patio with a cedar fence and outdoor dining"),
  ],
};
