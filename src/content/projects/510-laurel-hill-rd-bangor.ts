import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/510-laurel-hill-rd-bangor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/510-laurel-hill-rd-bangor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/510-laurel-hill-rd-bangor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "510-laurel-hill-rd-bangor",
  title: "510 Laurel Hill Rd, Bangor",
  description:
    "Real estate photography of 510 Laurel Hill Rd, a country home with a horse barn and open acreage in Bangor, PA, listed by Devon LeCompte and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-11",
      source: { system: "hdphotohub", siteId: 1082429 },
    },
  ],

  address: "510 Laurel Hill Rd, Bangor, PA",
  locality: "Bangor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 510 Laurel Hill Rd in August 2023.",
    "The photos show the home across a wide lawn, a family room with a fireplace and hardwood floors, a bathroom with a blue wainscot, a timber horse barn with stalls and aerial views of the barns and pastures.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey home across a wide green lawn"),
    image("main", "02-photo-02.jpg", "Family room with a fireplace, blue sofa and hardwood floors"),
    image("main", "03-photo-03.jpg", "Upstairs hallway with a wood stair railing"),
    image("main", "04-photo-04.jpg", "Bathroom with blue wainscoting and a dark mirror"),
    image("main", "05-photo-05.jpg", "Horse barn aisle with green stall fronts"),
    image("main", "06-photo-06.jpg", "Aerial view of the home, barn and pasture"),
    image("main", "07-photo-07.jpg", "Aerial view of outbuildings among green fields"),
    image("main", "08-photo-08.jpg", "Bright bedroom with two windows and wood floors"),
  ],
};
