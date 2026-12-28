import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/30-brownstone-dr-east-norriton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/30-brownstone-dr-east-norriton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/30-brownstone-dr-east-norriton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "30-brownstone-dr-east-norriton",
  title: "30 Brownstone Dr, East Norriton",
  description:
    "Real estate photography of 30 Brownstone Dr, a townhome with an arched front window and a rear deck in East Norriton, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-18",
      source: { system: "hdphotohub", siteId: 656931 },
    },
    {
      id: "s187914",
      label: "December 2020",
      date: "2020-12-21",
      source: { system: "hdphotohub", siteId: 187914 },
    },
  ],

  address: "30 Brownstone Dr, East Norriton, PA",
  locality: "East Norriton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 30 Brownstone Dr in July 2022, after an earlier winter shoot in December 2020.",
    "The photos show bright rooms with hardwood floors, a curved staircase under tall windows, a white kitchen, a fireplace dressed for the holidays and the home under fresh snow.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome with an arched window and a garage behind mature trees"),
    image("main", "02-photo-02.jpg", "Open room with hardwood floors and a white railing"),
    image("main", "03-photo-03.jpg", "Kitchen with white cabinets and a dark countertop"),
    image("main", "04-photo-04.jpg", "Room with an arched window and ceiling fan"),
    image("main", "05-photo-05.jpg", "Curved staircase beneath tall windows"),
    image("main", "06-photo-06.jpg", "Bathroom with a wide mirror and wood vanity"),
    image("main", "07-photo-07.jpg", "Garage with storage cabinets"),
    image("main", "08-photo-08.jpg", "Upstairs landing with a railing and ceiling light"),
    image("s187914", "01-photo-01.jpg", "Bedroom with a Christmas tree and large windows"),
    image("s187914", "02-photo-02.jpg", "Living room with a grey sofa and holiday garland"),
    image("s187914", "03-photo-03.jpg", "Holiday decorations beside a framed mirror"),
    image("s187914", "04-photo-04.jpg", "Townhome with a snowy driveway in winter"),
    image("s187914", "05-photo-05.jpg", "White kitchen decorated for the holidays"),
    image("s187914", "06-photo-06.jpg", "Fireplace with stockings and a holiday sign"),
    image("s187914", "07-photo-07.jpg", "Front door with a holiday wreath"),
    image("s187914", "08-photo-08.jpg", "Rear deck and townhomes in the snow"),
  ],
};
