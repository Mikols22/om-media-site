import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/18-fariston-rd-wayne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/18-fariston-rd-wayne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/18-fariston-rd-wayne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "18-fariston-rd-wayne",
  title: "18 Fariston Rd, Wayne",
  description:
    "Real estate photography of 18 Fariston Rd, a charming stone-accented home with a chef's kitchen and a covered patio overlooking a large lawn in Wayne, PA, listed by Ali Ogelsby. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-02",
      source: { system: "hdphotohub", siteId: 235726 },
    },
  ],

  address: "18 Fariston Rd, Wayne, PA",
  locality: "Wayne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 18 Fariston Rd for Ali Ogelsby in April 2021.",
    "Highlights include a white kitchen with a professional range, a navy-walled bath with a freestanding tub and a covered patio facing a broad green yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front walk leading through mature plantings to the home's entry"),
    image("main", "02-photo-02.jpg", "White kitchen with a professional range, pendant light and breakfast bar"),
    image("main", "03-photo-03.jpg", "Powder room with navy walls, a round mirror and pedestal sink"),
    image("main", "04-photo-04.jpg", "Bathroom with deep teal walls, a freestanding tub and black-and-white tile floor"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan, soft neutral bedding and a sloped ceiling"),
    image("main", "06-photo-06.jpg", "White kitchen with a small dining nook by the window"),
    image("main", "07-photo-07.jpg", "Home with a green roof, long driveway and mature trees"),
    image("main", "08-photo-08.jpg", "Covered patio with an outdoor dining table and ceiling fan overlooking the lawn"),
  ],
};
