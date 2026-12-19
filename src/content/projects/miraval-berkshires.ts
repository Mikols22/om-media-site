import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/miraval-berkshires";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/miraval-berkshires/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/miraval-berkshires.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "miraval-berkshires",
  title: "Miraval Berkshires",
  description:
    "Guest rooms and suites at Miraval Berkshires resort in Lenox, Massachusetts.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-30",
      source: { system: "hdphotohub", siteId: 1013067 },
    },
  ],

  locality: "Lenox, MA",

  industries: ["hospitality"],
  services: ["Hotel photography", "Interior photography"],

  credits: [
    {
      name: "Miraval Berkshires",
      role: "Client",
    },
  ],

  intro: [
    "A wellness resort in the hills: suites with fireplaces, soft-toned living rooms and views out over the grounds.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Miraval Berkshires — photo 1"),
    image("main", "02-photo-02.jpg", "Miraval Berkshires — photo 2"),
    image("main", "03-photo-03.jpg", "Miraval Berkshires — photo 3"),
    image("main", "04-photo-04.jpg", "Miraval Berkshires — photo 4"),
    image("main", "05-photo-05.jpg", "Miraval Berkshires — photo 5"),
    image("main", "06-photo-06.jpg", "Miraval Berkshires — photo 6"),
    image("main", "07-photo-07.jpg", "Miraval Berkshires — photo 7"),
    image("main", "08-photo-08.jpg", "Miraval Berkshires — photo 8"),
  ],
};
