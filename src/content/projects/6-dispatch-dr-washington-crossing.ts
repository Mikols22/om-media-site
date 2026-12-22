import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6-dispatch-dr-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6-dispatch-dr-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6-dispatch-dr-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6-dispatch-dr-washington-crossing",
  title: "6 Dispatch Dr, Washington Crossing",
  description:
    "Real estate photography of 6 Dispatch Dr, a brick-front townhome in Washington Crossing, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-04",
      source: { system: "hdphotohub", siteId: 1961691 },
    },
  ],

  address: "6 Dispatch Dr, Washington Crossing, PA",
  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6 Dispatch Dr in February 2025.",
    "The photos show a brick-front townhome with an attached garage, a dining room with a chandelier, a kitchen with granite counters, bright neutral rooms and a dual-sink bathroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front townhome with an attached garage on a sunny day"),
    image("main", "02-photo-02.jpg", "Dining room with a chandelier and neutral walls"),
    image("main", "03-photo-03.jpg", "Kitchen with granite countertops and white cabinets"),
    image("main", "04-photo-04.jpg", "Open hallway and stair railing with neutral walls"),
    image("main", "05-photo-05.jpg", "Empty room with neutral carpet and a bright window"),
    image("main", "06-photo-06.jpg", "Bathroom with a double vanity and large mirror"),
    image("main", "07-photo-07.jpg", "Unfinished utility space with insulated walls"),
    image("main", "08-photo-08.jpg", "Row of brick-front townhomes with driveways"),
  ],
};
