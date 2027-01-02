import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/276-w-mt-pleasant-ave-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/276-w-mt-pleasant-ave-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/276-w-mt-pleasant-ave-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "276-w-mt-pleasant-ave-ambler",
  title: "276 W Mt Pleasant Ave, Ambler",
  description:
    "Real estate photography of 276 W Mt Pleasant Ave, an elegant home with marble floors, a white chef's kitchen and a clawfoot-tub bath in Ambler, PA, listed by Wendie Steffens. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-07",
      source: { system: "hdphotohub", siteId: 194169 },
    },
  ],

  address: "276 W Mt Pleasant Ave, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 276 W Mt Pleasant Ave for Wendie Steffens in January 2021.",
    "The photos show a marble-floored foyer with a chandelier, a white kitchen with a hearth, a fireplace family room and a bath with a clawfoot tub.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Marble-floored foyer with a chandelier and arched doors"),
    image("main", "02-photo-02.jpg", "Dining room with a round table and tall windows"),
    image("main", "03-photo-03.jpg", "White kitchen with marble island and a stone hearth"),
    image("main", "04-photo-04.jpg", "Family room with a fireplace and grey seating"),
    image("main", "05-photo-05.jpg", "Bathroom with a clawfoot tub and arched window"),
    image("main", "06-photo-06.jpg", "Bedroom with a starburst ceiling and pink accents"),
    image("main", "07-photo-07.jpg", "Writing desk with an upholstered chair"),
    image("main", "08-photo-08.jpg", "Tall wood built-in cabinetry with a chandelier"),
  ],
};
