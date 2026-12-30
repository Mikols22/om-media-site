import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/farmhouse-kitchen-doylestown-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/farmhouse-kitchen-doylestown-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/farmhouse-kitchen-doylestown-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "farmhouse-kitchen-doylestown-gemmi",
  title: "A Farmhouse Kitchen with a Chef's Range — Doylestown",
  description:
    "Photography of a farmhouse kitchen renovation in Doylestown, PA, by Gemmi Construction — a professional range, a farmhouse sink, wide-plank oak floors and a mudroom bench — photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-09",
      source: { system: "hdphotohub", siteId: 394334 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown kitchen for John Gemmi of Gemmi Construction in December 2021. The photos show a professional range under a tiled backsplash, a farmhouse sink below a row of windows, warm oak floors and a beadboard mudroom with a built-in bench.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Professional range with red knobs and a stone tile backsplash"),
    image("main", "02-photo-02.jpg", "Farmhouse sink beneath a row of windows"),
    image("main", "03-photo-03.jpg", "Kitchen counter with a bowl of oranges by the windows"),
    image("main", "04-photo-04.jpg", "Close-up of wide-plank oak floors and black cabinet pulls"),
    image("main", "05-photo-05.jpg", "Exterior entry with a peaked roof and brick path"),
    image("main", "06-photo-06.jpg", "Kitchen with dark counters and a runner rug"),
    image("main", "07-photo-07.jpg", "Kitchen with a dark island and a bench beside a fireplace"),
    image("main", "08-photo-08.jpg", "Mudroom with beadboard, a wood bench and a wreath"),
  ],
};
