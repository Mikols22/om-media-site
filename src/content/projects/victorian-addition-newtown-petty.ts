import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/victorian-addition-newtown-petty";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/victorian-addition-newtown-petty/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/victorian-addition-newtown-petty.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "victorian-addition-newtown-petty",
  title: "A Victorian and Its Addition — Newtown",
  description:
    "A Victorian house in Newtown with a new addition by Joel Petty — the restored front and a modern kitchen behind.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-28",
      source: { system: "hdphotohub", siteId: 207044 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Joel Petty",
      role: "Architect",
    },
  ],

  intro: [
    "The old front kept intact, with a new wing behind it holding a bright kitchen and living space.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Victorian and Its Addition — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "A Victorian and Its Addition — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "A Victorian and Its Addition — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "A Victorian and Its Addition — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "A Victorian and Its Addition — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "A Victorian and Its Addition — Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "A Victorian and Its Addition — Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "A Victorian and Its Addition — Newtown — photo 8"),
  ],
};
