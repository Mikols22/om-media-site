import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/navy-bath-doylestown-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/navy-bath-doylestown-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/navy-bath-doylestown-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "navy-bath-doylestown-gemmi",
  title: "A Navy Bath — Doylestown",
  description:
    "A bathroom in Doylestown by Gemmi Construction — navy vanities, a stone shower and white panelling.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-23",
      source: { system: "hdphotohub", siteId: 444344 },
    },
  ],

  locality: "Doylestown, PA",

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
    "A crisp, tailored bath: navy cabinets, nickel fittings and a slate-grey shower.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Navy Bath — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "A Navy Bath — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "A Navy Bath — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "A Navy Bath — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "A Navy Bath — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "A Navy Bath — Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "A Navy Bath — Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "A Navy Bath — Doylestown — photo 8"),
  ],
};
