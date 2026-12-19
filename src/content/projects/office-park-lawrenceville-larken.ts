import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/office-park-lawrenceville-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/office-park-lawrenceville-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/office-park-lawrenceville-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "office-park-lawrenceville-larken",
  title: "An Office Park — Lawrenceville",
  description:
    "An office park in Lawrenceville owned by Larken Associates, photographed from the air in autumn.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-02",
      source: { system: "hdphotohub", siteId: 773319 },
    },
  ],

  locality: "Lawrenceville, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "Aerials and ground views of a low-rise office campus among the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "An Office Park — Lawrenceville — photo 1"),
    image("main", "02-photo-02.jpg", "An Office Park — Lawrenceville — photo 2"),
    image("main", "03-photo-03.jpg", "An Office Park — Lawrenceville — photo 3"),
    image("main", "04-photo-04.jpg", "An Office Park — Lawrenceville — photo 4"),
    image("main", "05-photo-05.jpg", "An Office Park — Lawrenceville — photo 5"),
    image("main", "06-photo-06.jpg", "An Office Park — Lawrenceville — photo 6"),
    image("main", "07-photo-07.jpg", "An Office Park — Lawrenceville — photo 7"),
    image("main", "08-photo-08.jpg", "An Office Park — Lawrenceville — photo 8"),
  ],
};
