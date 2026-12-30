import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/navy-bath-doylestown-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/navy-bath-doylestown-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/navy-bath-doylestown-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "navy-bath-doylestown-gemmi",
  title: "A Navy and White Spa Bath — Doylestown",
  description:
    "Photography of a navy and white bathroom renovation in Doylestown, PA, by Gemmi Construction — navy vanities, a frameless glass shower and a freestanding tub — photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-23",
      source: { system: "hdphotohub", siteId: 444344 },
    },
  ],

  locality: "Doylestown, PA",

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
    "OM Media photographed this Doylestown bath for John Gemmi of Gemmi Construction in December 2021. The photos show navy vanities, a frameless glass shower with a mosaic accent strip, a freestanding soaking tub and a charcoal tile floor.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Navy vanity with a framed mirror beside a glass shower"),
    image("main", "02-photo-02.jpg", "Bathroom with a frameless shower and a window"),
    image("main", "03-photo-03.jpg", "Shower with a vertical mosaic strip and rain head"),
    image("main", "04-photo-04.jpg", "Shower niche with a patterned tile inset"),
    image("main", "05-photo-05.jpg", "Dark vanity and glass shower on a charcoal tile floor"),
    image("main", "06-photo-06.jpg", "Freestanding soaking tub beneath a window"),
    image("main", "07-photo-07.jpg", "Close-up of penny mosaic tile beside charcoal tile"),
    image("main", "08-photo-08.jpg", "Shower with a rain head and a recessed niche"),
  ],
};
