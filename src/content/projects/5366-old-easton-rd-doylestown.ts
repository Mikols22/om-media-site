import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5366-old-easton-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5366-old-easton-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5366-old-easton-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5366-old-easton-rd-doylestown",
  title: "5366 Old Easton Rd, Doylestown",
  description:
    "Real estate photography of 5366 Old Easton Rd, a new white farmhouse-style home with a white kitchen and open-plan living in Doylestown, PA, listed by Marissa Holmes and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-30",
      source: { system: "hdphotohub", siteId: 751980 },
    },
  ],

  address: "5366 Old Easton Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Marissa Holmes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 5366 Old Easton Rd in September 2022.",
    "The photos show a white farmhouse-style home on open land, bright rooms with wide-plank floors and tall windows, and a white kitchen with a dark island and brass pendants.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White farmhouse-style home on open land"),
    image("main", "02-photo-02.jpg", "Bright living space with sliding doors and tall windows"),
    image("main", "03-photo-03.jpg", "Room with wide-plank floors and a ceiling fan"),
    image("main", "04-photo-04.jpg", "Upstairs landing with a black railing"),
    image("main", "05-photo-05.jpg", "Entry with white double doors"),
    image("main", "06-photo-06.jpg", "White kitchen with a dark island and bar stools"),
    image("main", "07-photo-07.jpg", "Kitchen island with stools beneath a pendant"),
    image("main", "08-photo-08.jpg", "White kitchen with a range and lantern pendant"),
  ],
};
