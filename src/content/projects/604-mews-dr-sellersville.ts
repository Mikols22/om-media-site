import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/604-mews-dr-sellersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/604-mews-dr-sellersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/604-mews-dr-sellersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "604-mews-dr-sellersville",
  title: "604 Mews Dr, Sellersville",
  description:
    "Real estate photography of 604 Mews Dr, a condominium with an open living area and a wooded-view balcony in Sellersville, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-04",
      source: { system: "hdphotohub", siteId: 468430 },
    },
  ],

  address: "604 Mews Dr, Sellersville, PA",
  locality: "Sellersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 604 Mews Dr for Clinton Polchan in February 2022. The listing shows an open living and dining room, a balcony overlooking the trees and a building set on a broad green lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front walkway leading to the white condominium building"),
    image("main", "02-photo-02.jpg", "Open living and dining area with a ceiling fan and a sofa"),
    image("main", "03-photo-03.jpg", "Covered balcony with chairs overlooking the woods"),
    image("main", "04-photo-04.jpg", "Hallway with carpet leading to the bedrooms"),
    image("main", "05-photo-05.jpg", "Bedroom with a grey daybed and white shelving"),
    image("main", "06-photo-06.jpg", "Bathroom with a shower curtain and towel rack"),
    image("main", "07-photo-07.jpg", "Laundry room with white washer and dryer and open shelving"),
    image("main", "08-photo-08.jpg", "Rear of the building with balconies above a green lawn"),
  ],
};
