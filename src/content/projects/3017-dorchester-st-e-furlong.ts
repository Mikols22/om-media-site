import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3017-dorchester-st-e-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3017-dorchester-st-e-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3017-dorchester-st-e-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3017-dorchester-st-e-furlong",
  title: "3017 Dorchester St E, Furlong",
  description:
    "Real estate photography of 3017 Dorchester St E, a brick townhome in a community with a clubhouse in Furlong, PA, listed by Lisa Povlow and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-15",
      source: { system: "hdphotohub", siteId: 619913 },
    },
  ],

  address: "3017 Dorchester St E, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3017 Dorchester St E in June 2022.",
    "The photos show brick townhomes with garages, a two-story entry with a lantern, a cherry kitchen with stainless appliances, a deck, a blue bath, a bright bedroom and the community clubhouse.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick townhomes with garages"),
    image("main", "02-photo-02.jpg", "Garage with an open door"),
    image("main", "03-photo-03.jpg", "Two-story entry with a lantern and plants"),
    image("main", "04-photo-04.jpg", "Kitchen with cherry cabinets and stainless appliances"),
    image("main", "05-photo-05.jpg", "Deck with white railings"),
    image("main", "06-photo-06.jpg", "Bathroom with blue walls and a white vanity"),
    image("main", "07-photo-07.jpg", "Bedroom with a ceiling fan and wood dresser"),
    image("main", "08-photo-08.jpg", "Community clubhouse across the lawn"),
  ],
};
