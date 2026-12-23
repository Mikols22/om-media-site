import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/655-n-16th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/655-n-16th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/655-n-16th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "655-n-16th-st-philadelphia",
  title: "655 N 16th St, Philadelphia",
  description:
    "Real estate photography of 655 N 16th St, a condominium in a converted historic brick building in Philadelphia, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-06",
      source: { system: "hdphotohub", siteId: 1301539 },
    },
  ],

  address: "655 N 16th St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 655 N 16th St in February 2024.",
    "The photos show a stately brick building with a wood entry, a kitchen with dark cabinets and white counters, bright rooms with wood floors and tall windows, a tiled bath, in-unit laundry and a parking area.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Historic brick building with tall windows"),
    image("main", "02-photo-02.jpg", "Wood entry doors beside a brick facade"),
    image("main", "03-photo-03.jpg", "Kitchen with dark cabinets and white counters"),
    image("main", "04-photo-04.jpg", "Open living area with wood floors and the kitchen beyond"),
    image("main", "05-photo-05.jpg", "Bright room with tall windows"),
    image("main", "06-photo-06.jpg", "Bathroom with a tiled tub and framed mirror"),
    image("main", "07-photo-07.jpg", "Stacked washer and dryer"),
    image("main", "08-photo-08.jpg", "Parking area beside the building"),
  ],
};
