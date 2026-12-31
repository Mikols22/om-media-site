import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/802-harvey-rd-wallingford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/802-harvey-rd-wallingford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/802-harvey-rd-wallingford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "802-harvey-rd-wallingford",
  title: "802 Harvey Rd, Wallingford",
  description:
    "Real estate photography of 802 Harvey Rd, a historic stone home with a clawfoot tub and stone cottage in Wallingford, PA, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-13",
      source: { system: "hdphotohub", siteId: 293063 },
    },
  ],

  address: "802 Harvey Rd, Wallingford, PA",
  locality: "Wallingford, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Wallingford listing in July 2021. The photos show a stone home with dormers above stone steps, a white-tiled bath with a clawfoot tub, rustic plank doors, deep-set windows and a stone cottage on the lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone home with dormers at the top of stone steps"),
    image("main", "02-photo-02.jpg", "Stone home with a steep roof among trees"),
    image("main", "03-photo-03.jpg", "Bathroom with a clawfoot tub and white subway tile"),
    image("main", "04-photo-04.jpg", "Rustic wood plank doors in a white wall"),
    image("main", "05-photo-05.jpg", "Deep window with green trim and a table lamp"),
    image("main", "06-photo-06.jpg", "Stone cottage on a green lawn"),
    image("main", "07-photo-07.jpg", "Kitchen with an island and breakfast table"),
    image("main", "08-photo-08.jpg", "Bathroom vanity with lights and a mirror"),
  ],
};
