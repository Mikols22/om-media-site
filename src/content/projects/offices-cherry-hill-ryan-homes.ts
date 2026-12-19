import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/offices-cherry-hill-ryan-homes";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/offices-cherry-hill-ryan-homes/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/offices-cherry-hill-ryan-homes.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "offices-cherry-hill-ryan-homes",
  title: "Offices — Cherry Hill",
  description:
    "A regional office in Cherry Hill for Ryan Homes — the building, the workspaces and the warehouse.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-22",
      source: { system: "hdphotohub", siteId: 376743 },
    },
  ],

  locality: "Cherry Hill, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Homes",
      role: "Builder",
    },
  ],

  intro: [
    "A practical record of a working office: the frontage, the desks and the storage behind.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Offices — Cherry Hill — photo 1"),
    image("main", "02-photo-02.jpg", "Offices — Cherry Hill — photo 2"),
    image("main", "03-photo-03.jpg", "Offices — Cherry Hill — photo 3"),
    image("main", "04-photo-04.jpg", "Offices — Cherry Hill — photo 4"),
    image("main", "05-photo-05.jpg", "Offices — Cherry Hill — photo 5"),
    image("main", "06-photo-06.jpg", "Offices — Cherry Hill — photo 6"),
    image("main", "07-photo-07.jpg", "Offices — Cherry Hill — photo 7"),
    image("main", "08-photo-08.jpg", "Offices — Cherry Hill — photo 8"),
  ],
};
