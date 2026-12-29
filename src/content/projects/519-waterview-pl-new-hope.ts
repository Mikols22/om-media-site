import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/519-waterview-pl-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/519-waterview-pl-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/519-waterview-pl-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "519-waterview-pl-new-hope",
  title: "519 Waterview Pl, New Hope",
  description:
    "Real estate photography of 519 Waterview Pl, a townhome with a fireplace living room, granite kitchen, rich wood doors and balconies in New Hope, PA, listed by Louise Williamson. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-18",
      source: { system: "hdphotohub", siteId: 463134 },
    },
  ],

  address: "519 Waterview Pl, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Louise Williamson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 519 Waterview Pl in February 2022.",
    "The photos show a living room with a white fireplace and colorful art, a granite kitchen with stainless appliances, rich wood double doors and the townhome's stacked balconies.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of tan townhomes with balconies behind bare trees"),
    image("main", "02-photo-02.jpg", "Living room with a lit white fireplace and colorful artwork"),
    image("main", "03-photo-03.jpg", "Kitchen with granite counters, stainless range and wall ovens"),
    image("main", "04-photo-04.jpg", "Rich wood double doors"),
    image("main", "05-photo-05.jpg", "Sitting room with a pink armchair and wood floors"),
    image("main", "06-photo-06.jpg", "Bedroom with a wood desk and lamp"),
    image("main", "07-photo-07.jpg", "Bathroom with a pedestal sink and tub"),
    image("main", "08-photo-08.jpg", "Townhome rear with balconies above a two-car garage"),
  ],
};
