import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/princeton-build-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/princeton-build-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/princeton-build-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "princeton-build-zaveta",
  title: "A Princeton Home Taking Shape",
  description:
    "Aerial construction photography of a large new custom home under construction in Princeton, NJ, built by Zaveta Custom Homes and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-13",
      source: { system: "hdphotohub", siteId: 226140 },
    },
  ],

  locality: "Princeton, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Princeton build for Zaveta Custom Homes in March 2021.",
    "Ground and drone views show the brick facade, multiple rooflines and hipped roof sections taking shape on a wooded lot.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick facade of the new home under construction with a dumpster on site"),
    image("main", "02-photo-02.jpg", "Overhead aerial view of the build and its graded lot"),
    image("main", "03-photo-03.jpg", "Aerial view of the home's rooflines and blue-tarped ground"),
    image("main", "04-photo-04.jpg", "Aerial view across the rear of the home under construction"),
    image("main", "05-photo-05.jpg", "High aerial view of the build site among mature trees"),
    image("main", "06-photo-06.jpg", "Aerial view of the new home and surrounding wooded lot"),
  ],
};
