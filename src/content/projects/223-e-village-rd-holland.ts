import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/223-e-village-rd-holland";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/223-e-village-rd-holland/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/223-e-village-rd-holland.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "223-e-village-rd-holland",
  title: "223 E Village Rd, Holland",
  description:
    "Real estate photography of 223 E Village Rd, a condominium with a private balcony in Holland, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2025",
      date: "2025-01-24",
      source: { system: "hdphotohub", siteId: 1942753 },
    },
  ],

  address: "223 E Village Rd, Holland, PA",
  locality: "Holland, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 223 E Village Rd in January 2025.",
    "The photos show the brick-and-siding building on a snowy day, a balcony looking out over the grounds, bright rooms with blue carpet, a kitchen with wood cabinets and a bathroom with a glass-block window.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Condominium building with brick and siding on a snowy day"),
    image("main", "02-photo-02.jpg", "Balcony railing overlooking snowy grounds and trees"),
    image("main", "03-photo-03.jpg", "Living area with white walls and blue carpet"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and white appliances"),
    image("main", "05-photo-05.jpg", "Kitchen and dining area with wood cabinets and a window"),
    image("main", "06-photo-06.jpg", "Bathroom with dark wood cabinets and beige tile"),
    image("main", "07-photo-07.jpg", "Empty room with white walls, blue carpet and a closet"),
    image("main", "08-photo-08.jpg", "Staircase with a teal door and glass-block window"),
  ],
};
