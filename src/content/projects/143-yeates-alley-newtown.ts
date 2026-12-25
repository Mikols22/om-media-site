import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/143-yeates-alley-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/143-yeates-alley-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/143-yeates-alley-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "143-yeates-alley-newtown",
  title: "143 Yeates Alley, Newtown",
  description:
    "Real estate photography of 143 Yeates Alley, a brick townhome with a white kitchen and spa-style bath in Newtown, PA, listed by Dave Marcolla and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-26",
      source: { system: "hdphotohub", siteId: 1066664 },
    },
  ],

  address: "143 Yeates Alley, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Newtown listing in July 2023.",
    "The photos show a classic red-brick townhome row, a white kitchen with pendant lights and an island, a corner soaking tub and a sunny bedroom with a reading nook.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-brick townhomes with white trim and black shutters"),
    image("main", "02-photo-02.jpg", "Townhome community street on a sunny day"),
    image("main", "03-photo-03.jpg", "Hallway with hardwood floors and staircase"),
    image("main", "04-photo-04.jpg", "White kitchen with pendant lights and island seating"),
    image("main", "05-photo-05.jpg", "Kitchen with white cabinets, stainless appliances and breakfast area"),
    image("main", "06-photo-06.jpg", "Primary bathroom with corner soaking tub and glass shower"),
    image("main", "07-photo-07.jpg", "Bathroom double vanity with framed art"),
    image("main", "08-photo-08.jpg", "Bedroom with built-in shelving and a reading chair by the window"),
  ],
};
