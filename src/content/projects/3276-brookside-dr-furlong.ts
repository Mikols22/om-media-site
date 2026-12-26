import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3276-brookside-dr-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3276-brookside-dr-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3276-brookside-dr-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3276-brookside-dr-furlong",
  title: "3276 Brookside Dr, Furlong",
  description:
    "Real estate photography of 3276 Brookside Dr, a stone-accented townhome with a rear deck in Furlong, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-14",
      source: { system: "hdphotohub", siteId: 923949 },
    },
  ],

  address: "3276 Brookside Dr, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3276 Brookside Dr in April 2023.",
    "The listing shows a bright living room with a fireplace, a dark-wood kitchen with granite counters, a spacious primary bedroom and a finished lower level with a sectional sofa.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome with a two-car garage and front lawn in Furlong"),
    image("main", "02-photo-02.jpg", "Living room with hardwood floors, a fireplace and ceiling fan"),
    image("main", "03-photo-03.jpg", "Kitchen with dark wood cabinets, granite counters and pendant lights"),
    image("main", "04-photo-04.jpg", "Primary bedroom with a wood bed and ceiling fan"),
    image("main", "05-photo-05.jpg", "Laundry room with a washer, dryer and white cabinets"),
    image("main", "06-photo-06.jpg", "Nursery with a grey crib and window"),
    image("main", "07-photo-07.jpg", "Finished lower level with a leather sectional and TV"),
    image("main", "08-photo-08.jpg", "Rear of the townhomes with decks over a green lawn"),
  ],
};
