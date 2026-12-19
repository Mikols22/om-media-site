import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/boyds-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/boyds-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/boyds-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "boyds-philadelphia",
  title: "Boyd's",
  description:
    "Brand photography for Boyd's — the flagship on Chestnut Street, the Wayne store, the tailors and the people.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-12",
      source: { system: "hdphotohub", siteId: 746782 },
    },
    {
      id: "s746781",
      label: "October 2022",
      date: "2022-10-11",
      source: { system: "hdphotohub", siteId: 746781 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["commercial", "lifestyle"],
  services: ["Brand photography", "Interior photography"],

  credits: [
    {
      name: "Boyd's",
      role: "Client",
    },
  ],

  intro: [
    "Two days with Philadelphia's landmark clothier: the building and the shop floors, the tailoring rooms at work, staff portraits and the delivery fleet out on the road.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Boyd's — photo 1"),
    image("main", "02-photo-02.jpg", "Boyd's — photo 2"),
    image("main", "03-photo-03.jpg", "Boyd's — photo 3"),
    image("main", "04-photo-04.jpg", "Boyd's — photo 4"),
    image("main", "05-photo-05.jpg", "Boyd's — photo 5"),
    image("main", "06-photo-06.jpg", "Boyd's — photo 6"),
    image("main", "07-photo-07.jpg", "Boyd's — photo 7"),
    image("main", "08-photo-08.jpg", "Boyd's — photo 8"),
    image("s746781", "01-photo-01.jpg", "Boyd's — photo 1"),
    image("s746781", "02-photo-02.jpg", "Boyd's — photo 2"),
    image("s746781", "03-photo-03.jpg", "Boyd's — photo 3"),
    image("s746781", "04-photo-04.jpg", "Boyd's — photo 4"),
    image("s746781", "05-photo-05.jpg", "Boyd's — photo 5"),
    image("s746781", "06-photo-06.jpg", "Boyd's — photo 6"),
    image("s746781", "07-photo-07.jpg", "Boyd's — photo 7"),
    image("s746781", "08-photo-08.jpg", "Boyd's — photo 8"),
  ],
};
