import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/screened-porch-washington-crossing-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/screened-porch-washington-crossing-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/screened-porch-washington-crossing-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "screened-porch-washington-crossing-gemmi",
  title: "A Screened Porch and Outdoor Kitchen — Washington Crossing",
  description:
    "Photography of a screened porch with an outdoor kitchen overlooking a pool in Washington Crossing, PA, built by Gemmi Construction and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-23",
      source: { system: "hdphotohub", siteId: 444343 },
    },
  ],

  locality: "Washington Crossing, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "OM Media photographed this Washington Crossing porch for John Gemmi of Gemmi Construction in December 2021. The photos show a stainless outdoor kitchen under a white beadboard ceiling, composite decking and a view out to the pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Screened porch with an outdoor kitchen and composite decking"),
    image("main", "02-photo-02.jpg", "Stainless outdoor kitchen cabinets below a mounted TV"),
    image("main", "03-photo-03.jpg", "White porch column above the deck with the pool beyond"),
    image("main", "04-photo-04.jpg", "Close-up of the composite deck boards"),
    image("main", "05-photo-05.jpg", "White beadboard ceiling detail"),
    image("main", "06-photo-06.jpg", "Crisp white roof soffit against blue sky and trees"),
  ],
};
