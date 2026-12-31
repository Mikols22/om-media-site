import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/264-w-ashland-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/264-w-ashland-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/264-w-ashland-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "264-w-ashland-st-doylestown",
  title: "264 W Ashland St, Doylestown",
  description:
    "Real estate photography of 264 W Ashland St, a red-brick townhome with dormers, hardwood floors and a white kitchen in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-03",
      source: { system: "hdphotohub", siteId: 363280 },
    },
  ],

  address: "264 W Ashland St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown listing in September 2021. The photos show a handsome red-brick facade with dormer windows, bright hardwood-floored rooms, a white kitchen with a chimney hood and a rear deck above the garages.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-brick townhomes with dormer windows and a front porch"),
    image("main", "02-photo-02.jpg", "Open living space with hardwood floors, chandelier and staircase"),
    image("main", "03-photo-03.jpg", "White kitchen with a chimney range hood, granite counters and double wall ovens"),
    image("main", "04-photo-04.jpg", "Deck off the living area with a black railing and large windows"),
    image("main", "05-photo-05.jpg", "Bright room with hardwood floors and white trim"),
    image("main", "06-photo-06.jpg", "Empty bedroom with carpet and a single window"),
    image("main", "07-photo-07.jpg", "Open room with a staircase and hardwood floors"),
    image("main", "08-photo-08.jpg", "Rear of the townhomes with decks above two-car garages"),
  ],
};
