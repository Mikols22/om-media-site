import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/563-cherry-valley-rd-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/563-cherry-valley-rd-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/563-cherry-valley-rd-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "563-cherry-valley-rd-princeton",
  title: "563 Cherry Valley Rd, Princeton",
  description:
    "Real estate photography of 563 Cherry Valley Rd, a farmhouse with exposed timber beams and a white kitchen island in Princeton, NJ, listed by Yael Zakut and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-15",
      source: { system: "hdphotohub", siteId: 1161729 },
    },
  ],

  address: "563 Cherry Valley Rd, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 563 Cherry Valley Rd in October 2023.",
    "The photos show a farmhouse set among trees, rooms framed by exposed timber posts and beams, a kitchen with a white island and dark counters, warm wood floors, a bathroom under rustic beams and a broad green lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Farmhouse with a long driveway surrounded by trees"),
    image("main", "02-photo-02.jpg", "Open living space with exposed timber beams and a modern stair railing"),
    image("main", "03-photo-03.jpg", "Kitchen with a white island, dark countertops and timber beams"),
    image("main", "04-photo-04.jpg", "Timber-framed hallway with wood posts and floors"),
    image("main", "05-photo-05.jpg", "Bathroom with a wood vanity, white counter and exposed beams"),
    image("main", "06-photo-06.jpg", "Room with timber posts and wood floors"),
    image("main", "07-photo-07.jpg", "Bathroom vessel sink with red artwork on the wall"),
    image("main", "08-photo-08.jpg", "Green backyard lawn bordered by trees and a shed"),
  ],
};
