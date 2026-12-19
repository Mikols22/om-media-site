import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/addition-in-progress-new-hope-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/addition-in-progress-new-hope-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/addition-in-progress-new-hope-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "addition-in-progress-new-hope-gemmi",
  title: "A New Addition Taking Shape — New Hope",
  description:
    "A large addition under construction in New Hope by Gemmi Construction, photographed from the air in autumn.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-03",
      source: { system: "hdphotohub", siteId: 427642 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "Progress aerials: the existing house, the new frame and the site among the autumn trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A New Addition Taking Shape — New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "A New Addition Taking Shape — New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "A New Addition Taking Shape — New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "A New Addition Taking Shape — New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "A New Addition Taking Shape — New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "A New Addition Taking Shape — New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "A New Addition Taking Shape — New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "A New Addition Taking Shape — New Hope — photo 8"),
  ],
};
