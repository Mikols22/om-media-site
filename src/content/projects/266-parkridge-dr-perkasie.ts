import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/266-parkridge-dr-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/266-parkridge-dr-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/266-parkridge-dr-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "266-parkridge-dr-perkasie",
  title: "266 Parkridge Dr, Perkasie",
  description:
    "Real estate photography of 266 Parkridge Dr, a colonial with a stone fireplace family room, white kitchen and sliding doors to a large yard in Perkasie, PA, listed by Clinton Polchan. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-18",
      source: { system: "hdphotohub", siteId: 481170 },
    },
  ],

  address: "266 Parkridge Dr, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 266 Parkridge Dr in February 2022.",
    "The photos show a bright living room, a white kitchen with black counters, a breakfast area with sliding doors, a family room with a stone fireplace and a spacious backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a two-car garage and front lawn"),
    image("main", "02-photo-02.jpg", "Living room with carpet and a staircase"),
    image("main", "03-photo-03.jpg", "White kitchen with black counters and stainless appliances"),
    image("main", "04-photo-04.jpg", "Breakfast area with sliding doors and kitchen"),
    image("main", "05-photo-05.jpg", "Laundry room with white cabinets and washer"),
    image("main", "06-photo-06.jpg", "Family room with a stone fireplace"),
    image("main", "07-photo-07.jpg", "Bedroom with green carpet and two windows"),
    image("main", "08-photo-08.jpg", "Large backyard with mature trees"),
  ],
};
