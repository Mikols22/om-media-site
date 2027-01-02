import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/89-n-savanna-dr-pottstown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/89-n-savanna-dr-pottstown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/89-n-savanna-dr-pottstown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "89-n-savanna-dr-pottstown",
  title: "89 N Savanna Dr, Pottstown",
  description:
    "Real estate photography of 89 N Savanna Dr, a colonial townhome with red shutters, hardwood floors and open green space behind it in Pottstown, PA, listed by Ali Jankowski. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-01",
      source: { system: "hdphotohub", siteId: 235273 },
    },
  ],

  address: "89 N Savanna Dr, Pottstown, PA",
  locality: "Pottstown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 89 N Savanna Dr for Ali Jankowski in April 2021.",
    "The home features an open living and dining area with hardwood floors, a kitchen with wood cabinetry and a wide open lawn out back.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial townhome with red shutters, a garage and front landscaping"),
    image("main", "02-photo-02.jpg", "Living room with blue sofas, hardwood floors and a gallery wall of framed photos"),
    image("main", "03-photo-03.jpg", "Dining area with a wood table beside the living room"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets, dark appliances and a view into the family room"),
    image("main", "05-photo-05.jpg", "Bathroom with a soaking tub and glass shower"),
    image("main", "06-photo-06.jpg", "Bathroom with a chevron shower curtain and white vanity"),
    image("main", "07-photo-07.jpg", "Laundry area with wood cabinetry and a washer"),
    image("main", "08-photo-08.jpg", "Wide open green lawn under a blue sky behind the home"),
  ],
};
