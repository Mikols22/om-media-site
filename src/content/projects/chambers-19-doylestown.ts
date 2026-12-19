import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/chambers-19-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/chambers-19-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/chambers-19-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "chambers-19-doylestown",
  title: "Chambers 19",
  description:
    "Chambers 19 on Main Street in Doylestown — the bar, the dining room and the plates, across two shoots.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-21",
      source: { system: "hdphotohub", siteId: 1097681 },
    },
    {
      id: "s508390",
      label: "March 2022",
      date: "2022-03-19",
      source: { system: "hdphotohub", siteId: 508390 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["food-and-bev", "hospitality"],
  services: ["Food photography", "Restaurant photography"],

  credits: [
    {
      name: "Chambers 19",
      role: "Client",
    },
  ],

  intro: [
    "Two visits to the same restaurant: the first for the rooms and the long bar, the second for the menu — steaks, cocktails and shared plates shot for print and social.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Chambers 19 — photo 1"),
    image("main", "02-photo-02.jpg", "Chambers 19 — photo 2"),
    image("main", "03-photo-03.jpg", "Chambers 19 — photo 3"),
    image("main", "04-photo-04.jpg", "Chambers 19 — photo 4"),
    image("main", "05-photo-05.jpg", "Chambers 19 — photo 5"),
    image("main", "06-photo-06.jpg", "Chambers 19 — photo 6"),
    image("main", "07-photo-07.jpg", "Chambers 19 — photo 7"),
    image("main", "08-photo-08.jpg", "Chambers 19 — photo 8"),
    image("s508390", "01-photo-01.jpg", "Chambers 19 — photo 1"),
    image("s508390", "02-photo-02.jpg", "Chambers 19 — photo 2"),
    image("s508390", "03-photo-03.jpg", "Chambers 19 — photo 3"),
    image("s508390", "04-photo-04.jpg", "Chambers 19 — photo 4"),
    image("s508390", "05-photo-05.jpg", "Chambers 19 — photo 5"),
    image("s508390", "06-photo-06.jpg", "Chambers 19 — photo 6"),
    image("s508390", "07-photo-07.jpg", "Chambers 19 — photo 7"),
    image("s508390", "08-photo-08.jpg", "Chambers 19 — photo 8"),
  ],
};
