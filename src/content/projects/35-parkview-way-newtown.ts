import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/35-parkview-way-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/35-parkview-way-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/35-parkview-way-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "35-parkview-way-newtown",
  title: "35 Parkview Way, Newtown",
  description:
    "Real estate photography of 35 Parkview Way, a townhome with French doors, a wood-cabinet kitchen and light blue living spaces in Newtown, PA, listed by Kurt Marhefka and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-06",
      source: { system: "hdphotohub", siteId: 2182947 },
    },
  ],

  address: "35 Parkview Way, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 35 Parkview Way in Newtown in May 2025.",
    "The photos show the townhome's landscaped front, a light blue living room, a dining room with French doors, a kitchen with a gas range and island, a bright breakfast nook and comfortable bedrooms and baths.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome with a landscaped front bed and red mulch"),
    image("main", "02-photo-02.jpg", "Living room with light blue walls and a grey sectional"),
    image("main", "03-photo-03.jpg", "Dining room with French doors and a pendant light"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets, gas range and an island"),
    image("main", "05-photo-05.jpg", "Breakfast nook with a table and chairs by a bright window"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and window"),
    image("main", "07-photo-07.jpg", "Bathroom with a wood vanity and framed mirror"),
    image("main", "08-photo-08.jpg", "Powder room with a round vanity and blue door"),
  ],
};
