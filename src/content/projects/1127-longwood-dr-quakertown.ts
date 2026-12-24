import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1127-longwood-dr-quakertown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1127-longwood-dr-quakertown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1127-longwood-dr-quakertown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1127-longwood-dr-quakertown",
  title: "1127 Longwood Dr, Quakertown",
  description:
    "Real estate photography of 1127 Longwood Dr, a family home with a white kitchen, a sunroom and a big backyard in Quakertown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-11",
      source: { system: "hdphotohub", siteId: 1122350 },
    },
  ],

  address: "1127 Longwood Dr, Quakertown, PA",
  locality: "Quakertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1127 Longwood Dr in September 2023.",
    "The photos show a two-storey foyer with a wood staircase, a white kitchen with a dining area, a sunroom under a vaulted ceiling, a bathroom, a two-car garage and a wide green backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey foyer with a wood staircase"),
    image("main", "02-photo-02.jpg", "White kitchen and dining area with a chandelier"),
    image("main", "03-photo-03.jpg", "White kitchen with a tile backsplash and stainless appliances"),
    image("main", "04-photo-04.jpg", "Sunroom with a vaulted ceiling and red sofa"),
    image("main", "05-photo-05.jpg", "Room with closet doors and decor"),
    image("main", "06-photo-06.jpg", "Bathroom with a wood vanity and red valance"),
    image("main", "07-photo-07.jpg", "Two-car garage with a wood-look door"),
    image("main", "08-photo-08.jpg", "Wide backyard lawn with a play set"),
  ],
};
