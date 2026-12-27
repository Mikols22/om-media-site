import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/215-media-line-rd-broomall";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/215-media-line-rd-broomall/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/215-media-line-rd-broomall.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "215-media-line-rd-broomall",
  title: "215 Media Line Rd, Broomall",
  description:
    "Real estate photography of 215 Media Line Rd, a white Cape Cod with a wood kitchen and backyard deck in Broomall, PA, listed by Jason Katz and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-01",
      source: { system: "hdphotohub", siteId: 745851 },
    },
  ],

  address: "215 Media Line Rd, Broomall, PA",
  locality: "Broomall, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Katz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 215 Media Line Rd in September 2022.",
    "The photos show a white Cape Cod with a garden, a wood kitchen with stainless appliances, a living room with a white staircase, a serene bedroom and a deck over the lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White Cape Cod with a front garden"),
    image("main", "02-photo-02.jpg", "Kitchen with wood cabinets and a dining table"),
    image("main", "03-photo-03.jpg", "Living room with a white staircase and grey sofa"),
    image("main", "04-photo-04.jpg", "Bedroom with white bedding and a window"),
    image("main", "05-photo-05.jpg", "Bathroom with a marble-look tub surround"),
    image("main", "06-photo-06.jpg", "Basement with laundry and storage"),
    image("main", "07-photo-07.jpg", "Bathroom with a window and vanity"),
    image("main", "08-photo-08.jpg", "Deck overlooking the backyard and garage"),
  ],
};
