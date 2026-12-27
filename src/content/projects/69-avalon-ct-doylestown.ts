import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/69-avalon-ct-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/69-avalon-ct-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/69-avalon-ct-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "69-avalon-ct-doylestown",
  title: "69 Avalon Ct, Doylestown",
  description:
    "Real estate photography of 69 Avalon Ct, a townhome with a white kitchen and fireplace living room in Doylestown, PA, listed by Stacy Hilman and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-02",
      source: { system: "hdphotohub", siteId: 780243 },
    },
  ],

  address: "69 Avalon Ct, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stacy Hilman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 69 Avalon Ct in November 2022.",
    "The photos show a townhome in an autumn community, a breakfast nook with shutters, a dining room, a living room with a fireplace and a white kitchen with marble counters.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome row with garages under blue sky"),
    image("main", "02-photo-02.jpg", "Community entrance sign among autumn plantings"),
    image("main", "03-photo-03.jpg", "Breakfast nook with a round table and plantation shutters"),
    image("main", "04-photo-04.jpg", "Dining room with a chandelier and white walls"),
    image("main", "05-photo-05.jpg", "Living room with a fireplace and white sofas"),
    image("main", "06-photo-06.jpg", "Bedroom with a four-poster bed and hardwood floors"),
    image("main", "07-photo-07.jpg", "Marble counter with plants and a window"),
    image("main", "08-photo-08.jpg", "White kitchen with stainless range and microwave"),
  ],
};
