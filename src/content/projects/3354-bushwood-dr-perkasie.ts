import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3354-bushwood-dr-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3354-bushwood-dr-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3354-bushwood-dr-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3354-bushwood-dr-perkasie",
  title: "3354 Bushwood Dr, Perkasie",
  description:
    "Real estate photography of 3354 Bushwood Dr, a home in a community with a pool and green open space in Perkasie, PA, listed by Kurt Marhefka and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-22",
      source: { system: "hdphotohub", siteId: 2237803 },
    },
  ],

  address: "3354 Bushwood Dr, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3354 Bushwood Dr in Perkasie in May 2025.",
    "The photos show the stone-accented façade, a walking path through open lawn, bright rooms with large windows, a granite-island kitchen and the community pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with a stone-accented façade and green front lawn"),
    image("main", "02-photo-02.jpg", "Walking path through open lawn beside neighbouring homes"),
    image("main", "03-photo-03.jpg", "Bright room with two windows overlooking green fields"),
    image("main", "04-photo-04.jpg", "Open room with neutral carpet and white walls"),
    image("main", "05-photo-05.jpg", "Kitchen with a granite island and view to the living area"),
    image("main", "06-photo-06.jpg", "Bedroom with a wood bed frame and window"),
    image("main", "07-photo-07.jpg", "Bedroom with a four-poster bed and carpeted floor"),
    image("main", "08-photo-08.jpg", "Community pool with lounge chairs and a clubhouse"),
  ],
};
