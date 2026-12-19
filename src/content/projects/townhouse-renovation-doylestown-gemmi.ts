import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/townhouse-renovation-doylestown-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/townhouse-renovation-doylestown-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/townhouse-renovation-doylestown-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "townhouse-renovation-doylestown-gemmi",
  title: "A Townhouse Renovation — Doylestown",
  description:
    "A renovated townhouse in Doylestown by Gemmi Construction — blue-painted rooms, built-ins and an attic bedroom.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-17",
      source: { system: "hdphotohub", siteId: 403536 },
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
    "Colour and joinery throughout: soft blues, painted built-ins and a long attic bedroom with storage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Townhouse Renovation — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "A Townhouse Renovation — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "A Townhouse Renovation — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "A Townhouse Renovation — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "A Townhouse Renovation — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "A Townhouse Renovation — Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "A Townhouse Renovation — Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "A Townhouse Renovation — Doylestown — photo 8"),
  ],
};
