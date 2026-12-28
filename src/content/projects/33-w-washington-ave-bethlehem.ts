import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/33-w-washington-ave-bethlehem";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/33-w-washington-ave-bethlehem/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/33-w-washington-ave-bethlehem.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "33-w-washington-ave-bethlehem",
  title: "33 W Washington Ave, Bethlehem",
  description:
    "Real estate photography of 33 W Washington Ave, a brick townhome in a row of townhouses in Bethlehem, PA, listed by Jenna Busik and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-06",
      source: { system: "hdphotohub", siteId: 644157 },
    },
  ],

  address: "33 W Washington Ave, Bethlehem, PA",
  locality: "Bethlehem, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jenna Busik",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 33 W Washington Ave in July 2022.",
    "The photos show a brick townhome with a garage, a lower-level family room, a living room with a blue sofa and sliding doors, a dining area and a bedroom with a colourful quilt.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick townhome with a garage and front lawn"),
    image("main", "02-photo-02.jpg", "Lower-level room with a blue sofa and closets"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and view to the dining area"),
    image("main", "04-photo-04.jpg", "Living room with a blue sofa and sliding glass door"),
    image("main", "05-photo-05.jpg", "Entry with the door open to the front walk"),
    image("main", "06-photo-06.jpg", "Bathroom with a soaking tub and stone-look wall"),
    image("main", "07-photo-07.jpg", "Bedroom with a red and blue quilt"),
    image("main", "08-photo-08.jpg", "Row of brick townhomes under a blue sky"),
  ],
};
