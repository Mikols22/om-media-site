import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/hyatt-centric-times-square";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/hyatt-centric-times-square/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/hyatt-centric-times-square.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "hyatt-centric-times-square",
  title: "Hyatt Centric Times Square",
  description:
    "Hotel photography of rooms, suites, dining and event spaces at Hyatt Centric Times Square in New York, NY, photographed by OM Media across two shoots.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-04",
      source: { system: "hdphotohub", siteId: 1085318 },
    },
    {
      id: "s746757",
      label: "August 2022",
      date: "2022-08-14",
      source: { system: "hdphotohub", siteId: 746757 },
    },
  ],

  locality: "New York, NY",

  industries: ["hospitality"],
  services: ["Hotel photography", "Interior photography"],

  credits: [
    {
      name: "Hyatt Centric Times Square",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed Hyatt Centric Times Square in October 2023 and August 2022.",
    "The photos show guest rooms with city views, dark-tiled bathrooms, the lobby bar and market, grab-and-go food, a suite living room and a long boardroom table set for meetings.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Guest room with a white bed and floor-to-ceiling window"),
    image("main", "02-photo-02.jpg", "Bathroom with a glass shower and dark vanity"),
    image("main", "03-photo-03.jpg", "Bathroom with black tile and a white tub"),
    image("main", "04-photo-04.jpg", "Desk area with a colourful wall graphic"),
    image("main", "05-photo-05.jpg", "Bedside with a wood headboard and lamp"),
    image("main", "06-photo-06.jpg", "Lobby bar with tables and moody lighting"),
    image("main", "07-photo-07.jpg", "Hotel market and lounge with seating"),
    image("main", "08-photo-08.jpg", "Grab-and-go pastries and canned drinks"),
    image("s746757", "01-photo-01.jpg", "Suite living area with a desk and armchair"),
    image("s746757", "02-photo-02.jpg", "King room with a blue rug and city-view window"),
    image("s746757", "03-photo-03.jpg", "Guest room with a wall of windows facing city towers"),
    image("s746757", "04-photo-04.jpg", "Bathroom with a long vanity and dark tile"),
    image("s746757", "05-photo-05.jpg", "Room key card on a counter"),
    image("s746757", "06-photo-06.jpg", "Long meeting room table set for an event"),
    image("s746757", "07-photo-07.jpg", "Boardroom with a wooden table and screen"),
    image("s746757", "08-photo-08.jpg", "Suite living room with a leather sofa and skyline view"),
  ],
};
