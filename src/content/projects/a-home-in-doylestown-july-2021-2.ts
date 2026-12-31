import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-july-2021-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-july-2021-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-july-2021-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-july-2021-2",
  title: "A Classic Colonial on Parklike Grounds — Doylestown",
  description:
    "Real estate photography of a colonial with a white kitchen, beamed family room and parklike lawns in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-07",
      source: { system: "hdphotohub", siteId: 312265 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown home in July 2021. The photos show a cosy living room, a white kitchen with a breakfast area, a beamed family room and a colonial set among tall trees on broad lawns.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a sofa and bright window"),
    image("main", "02-photo-02.jpg", "Bathroom with a tiled tub surround and wood vanity"),
    image("main", "03-photo-03.jpg", "White kitchen with a cooktop and tile backsplash"),
    image("main", "04-photo-04.jpg", "Bedroom with a striped bedspread"),
    image("main", "05-photo-05.jpg", "Kitchen and breakfast area with pendant lights"),
    image("main", "06-photo-06.jpg", "Broad lawn with tall trees and the home beyond"),
    image("main", "07-photo-07.jpg", "Colonial home behind a large shade tree"),
    image("main", "08-photo-08.jpg", "Family room with exposed beams and sofas"),
  ],
};
