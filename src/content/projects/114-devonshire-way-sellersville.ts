import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/114-devonshire-way-sellersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/114-devonshire-way-sellersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/114-devonshire-way-sellersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "114-devonshire-way-sellersville",
  title: "114 Devonshire Way, Sellersville",
  description:
    "Real estate photography of 114 Devonshire Way, a carriage home with a red-roofed portico and a flower-lined courtyard entry in Sellersville, PA, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-04",
      source: { system: "hdphotohub", siteId: 380791 },
    },
  ],

  address: "114 Devonshire Way, Sellersville, PA",
  locality: "Sellersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 114 Devonshire Way for Caryn Black in October 2021. The listing shows a carriage home with a standing-seam red portico roof, a flower-filled entry courtyard, a dining room with a wood hutch and a kitchen with granite counters.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Carriage home with a red portico roof and white garage"),
    image("main", "02-photo-02.jpg", "Courtyard entry walk lined with flowers"),
    image("main", "03-photo-03.jpg", "Dining room with a wood hutch and chandelier"),
    image("main", "04-photo-04.jpg", "Walk-in closet with built-in drawers"),
    image("main", "05-photo-05.jpg", "Laundry room with orange walls and white machines"),
    image("main", "06-photo-06.jpg", "Kitchen with maple cabinets and a red accent wall"),
    image("main", "07-photo-07.jpg", "Aerial view of the carriage-home community and green fields"),
    image("main", "08-photo-08.jpg", "Front of the home with a white picket fence"),
  ],
};
