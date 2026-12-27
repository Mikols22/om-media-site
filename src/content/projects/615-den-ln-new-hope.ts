import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/615-den-ln-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/615-den-ln-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/615-den-ln-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "615-den-ln-new-hope",
  title: "615 Den Ln, New Hope",
  description:
    "Real estate photography of 615 Den Ln, a colonial with a white kitchen, finished lower level and backyard patio in New Hope, PA, listed by Sarah Peters and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-26",
      source: { system: "hdphotohub", siteId: 776483 },
    },
  ],

  address: "615 Den Ln, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 615 Den Ln in October 2022.",
    "The photos show a stone-accented colonial, a living room with blue sofas, a white kitchen, a primary suite with a soaking tub and a spacious finished lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial with stone accents and a two-car garage"),
    image("main", "02-photo-02.jpg", "Living room with blue sofas and a glass coffee table"),
    image("main", "03-photo-03.jpg", "White kitchen with stainless appliances and a ceiling fan"),
    image("main", "04-photo-04.jpg", "Primary bath with a soaking tub and glass shower"),
    image("main", "05-photo-05.jpg", "Bedroom with blue bedding and a ceiling fan"),
    image("main", "06-photo-06.jpg", "Finished lower level with sofas and a games area"),
    image("main", "07-photo-07.jpg", "Bedroom with a white bed and sunlit windows"),
    image("main", "08-photo-08.jpg", "Rear deck and patio with an umbrella"),
  ],
};
