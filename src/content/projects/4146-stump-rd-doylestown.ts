import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4146-stump-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4146-stump-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4146-stump-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4146-stump-rd-doylestown",
  title: "4146 Stump Rd, Doylestown",
  description:
    "Real estate photography of 4146 Stump Rd, a brick colonial with a bright white kitchen and a wide lawn in Doylestown, PA, listed by Neal Cohen and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-27",
      source: { system: "hdphotohub", siteId: 1191593 },
    },
  ],

  address: "4146 Stump Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Neal Cohen",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4146 Stump Rd in October 2023.",
    "The photos show a brick-and-siding colonial with a covered front porch, a white kitchen with a large island and pendant lights, a sunny dining area, a renovated bathroom and a broad green backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of a brick colonial home across a wide green lawn"),
    image("main", "02-photo-02.jpg", "Closer view of the front porch and brick facade"),
    image("main", "03-photo-03.jpg", "Open kitchen and family room with a fireplace and sliding glass doors"),
    image("main", "04-photo-04.jpg", "White kitchen with a large island, bar stools and pendant lights"),
    image("main", "05-photo-05.jpg", "Dining area beside the kitchen with wood floors and large windows"),
    image("main", "06-photo-06.jpg", "Bathroom with a white tub, wood vanity and tiled walls"),
    image("main", "07-photo-07.jpg", "Back of the home with a patio and green lawn"),
    image("main", "08-photo-08.jpg", "Wide backyard lawn under a blue sky with the house in the distance"),
  ],
};
