import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/apartments-pohatcong-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/apartments-pohatcong-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/apartments-pohatcong-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "apartments-pohatcong-larken",
  title: "Apartments — Pohatcong",
  description:
    "A new apartment community in Pohatcong by Larken Associates — the buildings, the courtyards and the model units.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-24",
      source: { system: "hdphotohub", siteId: 1799492 },
    },
  ],

  locality: "Pohatcong Township, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "A large leasing shoot: the community from the air, the clubhouse and the apartments.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Apartments — Pohatcong — photo 1"),
    image("main", "02-photo-02.jpg", "Apartments — Pohatcong — photo 2"),
    image("main", "03-photo-03.jpg", "Apartments — Pohatcong — photo 3"),
    image("main", "04-photo-04.jpg", "Apartments — Pohatcong — photo 4"),
    image("main", "05-photo-05.jpg", "Apartments — Pohatcong — photo 5"),
    image("main", "06-photo-06.jpg", "Apartments — Pohatcong — photo 6"),
    image("main", "07-photo-07.jpg", "Apartments — Pohatcong — photo 7"),
    image("main", "08-photo-08.jpg", "Apartments — Pohatcong — photo 8"),
  ],
};
