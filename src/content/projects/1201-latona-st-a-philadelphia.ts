import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1201-latona-st-a-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1201-latona-st-a-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1201-latona-st-a-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1201-latona-st-a-philadelphia",
  title: "1201 Latona St #A, Philadelphia",
  description:
    "Real estate photography of 1201 Latona St #A, a modern townhome with a spa-style bath and private roof deck in Philadelphia, PA, listed by Melanie Stecura and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-13",
      source: { system: "hdphotohub", siteId: 1357686 },
    },
  ],

  address: "1201 Latona St #A, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melanie Stecura",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1201 Latona St #A in March 2024.",
    "The photos show a contemporary townhome with an open living room, a kitchen with stainless appliances, a modern staircase with black railings, a bath with a soaking tub and glass shower, and a roof deck with city views.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Contemporary townhome on a city corner"),
    image("main", "02-photo-02.jpg", "Living room with a white sofa and large windows"),
    image("main", "03-photo-03.jpg", "Kitchen with stainless appliances beside a modern staircase"),
    image("main", "04-photo-04.jpg", "Lower level with shelving and a staircase"),
    image("main", "05-photo-05.jpg", "Powder room with a dark vanity"),
    image("main", "06-photo-06.jpg", "Staircase with black metal railings"),
    image("main", "07-photo-07.jpg", "Bathroom with a soaking tub and glass shower"),
    image("main", "08-photo-08.jpg", "Roof deck with seating and city views"),
  ],
};
