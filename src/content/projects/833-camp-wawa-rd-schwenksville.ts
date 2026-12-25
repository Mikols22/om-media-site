import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/833-camp-wawa-rd-schwenksville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/833-camp-wawa-rd-schwenksville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/833-camp-wawa-rd-schwenksville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "833-camp-wawa-rd-schwenksville",
  title: "833 Camp Wawa Rd, Schwenksville",
  description:
    "Real estate photography of 833 Camp Wawa Rd, a country home with an in-ground pool, vaulted wood-beam living room and tennis court in Schwenksville, PA, listed by Petrina Unger and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-12",
      source: { system: "hdphotohub", siteId: 1042712 },
    },
  ],

  address: "833 Camp Wawa Rd, Schwenksville, PA",
  locality: "Schwenksville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Petrina Unger",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Schwenksville listing in July 2023.",
    "The photos show a pool lined with red umbrellas, a sunroom with a hand-painted mural, a cathedral living room with timber beams and stone fireplace, and aerial views of gardens and a tennis court.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "In-ground pool with red umbrellas and lounge chairs"),
    image("main", "02-photo-02.jpg", "Sunroom with a painted landscape mural"),
    image("main", "03-photo-03.jpg", "Family room with leather sofa and bright windows"),
    image("main", "04-photo-04.jpg", "Living room with vaulted timber ceiling and stone fireplace"),
    image("main", "05-photo-05.jpg", "Bathroom with glass shower and long vanity"),
    image("main", "06-photo-06.jpg", "Bright room with built-in white shelves and brick floor"),
    image("main", "07-photo-07.jpg", "Aerial view of the home, vegetable garden and lawn"),
    image("main", "08-photo-08.jpg", "Aerial view of the pool and tennis court among trees"),
  ],
};
