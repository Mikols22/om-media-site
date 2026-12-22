import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/408-siena-wy-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/408-siena-wy-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/408-siena-wy-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "408-siena-wy-perkasie",
  title: "408 Siena Wy, Perkasie",
  description:
    "Real estate photography of 408 Siena Wy, a two-story home with lake views and a rear deck in Perkasie, PA, listed by Marissa Holmes and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2025",
      date: "2025-01-20",
      source: { system: "hdphotohub", siteId: 1932420 },
    },
  ],

  address: "408 Siena Wy, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Marissa Holmes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 408 Siena Wy in January 2025.",
    "The photos show a two-story home with a two-car garage, a dining room with a trestle table, rooms with walls of windows looking out to the water, a tufted-bed primary suite and a rear deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of a two-story home with a two-car garage under a blue sky"),
    image("main", "02-photo-02.jpg", "Dining room with a long trestle table, upholstered chairs and a chandelier"),
    image("main", "03-photo-03.jpg", "Sitting room with white armchairs and large windows overlooking the water"),
    image("main", "04-photo-04.jpg", "Office nook with built-in white cabinets and a window view of the water"),
    image("main", "05-photo-05.jpg", "Open family room with a patterned rug, window wall and exposed beam"),
    image("main", "06-photo-06.jpg", "Primary bedroom with a tufted sleigh bed and windows facing the water"),
    image("main", "07-photo-07.jpg", "Bathroom with a granite vanity and pink accents"),
    image("main", "08-photo-08.jpg", "Rear of the home with a raised deck and stairs to a snowy yard"),
  ],
};
