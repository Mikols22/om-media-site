import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1118-e-willow-grove-ave-glenside";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1118-e-willow-grove-ave-glenside/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1118-e-willow-grove-ave-glenside.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1118-e-willow-grove-ave-glenside",
  title: "1118 E Willow Grove Ave, Glenside",
  description:
    "Real estate photography of 1118 E Willow Grove Ave, a renovated home with a bright white kitchen in Glenside, PA, listed by Team Whetzel.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2025",
      date: "2025-11-05",
      source: { system: "hdphotohub", siteId: 2641629 },
    },
  ],

  address: "1118 E Willow Grove Ave, Glenside, PA",
  locality: "Glenside, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Glenside home in November 2025.",
    "A fully renovated white kitchen with a pro range and a sunny open plan lead the set.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Pro range knobs and stainless detail"),
    image("main", "02-photo-02.jpg", "White kitchen with an island and chandelier"),
    image("main", "03-photo-03.jpg", "Farmhouse sink under a wide window"),
    image("main", "04-photo-04.jpg", "White cabinets and stainless appliances"),
    image("main", "05-photo-05.jpg", "Dining area with a console"),
    image("main", "06-photo-06.jpg", "Bath with a freestanding tub"),
    image("main", "07-photo-07.jpg", "Range wall with white cabinetry"),
    image("main", "08-photo-08.jpg", "Open dining and living area"),
  ],
};
