import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/117-banbury-ave-north-wales";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/117-banbury-ave-north-wales/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/117-banbury-ave-north-wales.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "117-banbury-ave-north-wales",
  title: "117 Banbury Ave, North Wales",
  description:
    "Real estate photography of 117 Banbury Ave, a colonial home with a covered deck in North Wales, PA, listed by Marissa Holmes and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-28",
      source: { system: "hdphotohub", siteId: 889888 },
    },
  ],

  address: "117 Banbury Ave, North Wales, PA",
  locality: "North Wales, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Marissa Holmes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 117 Banbury Ave in March 2023.",
    "The listing shows a colonial with a two-car garage, hardwood living spaces, a wood kitchen with stainless appliances, a finished lower level and a covered deck for outdoor dining.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a two-car garage and lawn in North Wales"),
    image("main", "02-photo-02.jpg", "Living room with hardwood floors and a staircase"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets, an island and stainless-steel appliances"),
    image("main", "04-photo-04.jpg", "Family room with leather sofas and sliding doors"),
    image("main", "05-photo-05.jpg", "Finished lower level with carpet"),
    image("main", "06-photo-06.jpg", "Bathroom with a tub and shower"),
    image("main", "07-photo-07.jpg", "Primary bath with a soaking tub and green walls"),
    image("main", "08-photo-08.jpg", "Covered deck with a ceiling fan and dining table"),
  ],
};
