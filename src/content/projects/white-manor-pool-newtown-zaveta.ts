import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/white-manor-pool-newtown-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/white-manor-pool-newtown-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/white-manor-pool-newtown-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "white-manor-pool-newtown-zaveta",
  title: "A White Manor and Pool — Newtown",
  description:
    "A white manor house in Newtown by Zaveta Custom Homes — a long kitchen, a wine wall and a pool over the fields.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-22",
      source: { system: "hdphotohub", siteId: 1107093 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "A bright, crisp house with a glass wine display and a pool looking out across open country.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A White Manor and Pool — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "A White Manor and Pool — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "A White Manor and Pool — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "A White Manor and Pool — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "A White Manor and Pool — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "A White Manor and Pool — Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "A White Manor and Pool — Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "A White Manor and Pool — Newtown — photo 8"),
  ],
};
