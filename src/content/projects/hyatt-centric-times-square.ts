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
    "Rooms, suites and event spaces at Hyatt Centric Times Square, across two shoots.",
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
    "A Midtown hotel photographed twice: guest rooms with their city views, the bathrooms, the meeting rooms and the lobby café.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Hyatt Centric Times Square — photo 1"),
    image("main", "02-photo-02.jpg", "Hyatt Centric Times Square — photo 2"),
    image("main", "03-photo-03.jpg", "Hyatt Centric Times Square — photo 3"),
    image("main", "04-photo-04.jpg", "Hyatt Centric Times Square — photo 4"),
    image("main", "05-photo-05.jpg", "Hyatt Centric Times Square — photo 5"),
    image("main", "06-photo-06.jpg", "Hyatt Centric Times Square — photo 6"),
    image("main", "07-photo-07.jpg", "Hyatt Centric Times Square — photo 7"),
    image("main", "08-photo-08.jpg", "Hyatt Centric Times Square — photo 8"),
    image("s746757", "01-photo-01.jpg", "Hyatt Centric Times Square — photo 1"),
    image("s746757", "02-photo-02.jpg", "Hyatt Centric Times Square — photo 2"),
    image("s746757", "03-photo-03.jpg", "Hyatt Centric Times Square — photo 3"),
    image("s746757", "04-photo-04.jpg", "Hyatt Centric Times Square — photo 4"),
    image("s746757", "05-photo-05.jpg", "Hyatt Centric Times Square — photo 5"),
    image("s746757", "06-photo-06.jpg", "Hyatt Centric Times Square — photo 6"),
    image("s746757", "07-photo-07.jpg", "Hyatt Centric Times Square — photo 7"),
    image("s746757", "08-photo-08.jpg", "Hyatt Centric Times Square — photo 8"),
  ],
};
