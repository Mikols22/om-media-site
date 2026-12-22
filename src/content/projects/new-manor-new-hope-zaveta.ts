import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/new-manor-new-hope-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/new-manor-new-hope-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/new-manor-new-hope-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "new-manor-new-hope-zaveta",
  title: "A New Manor — New Hope",
  description:
    "Construction photography of a new manor house in New Hope, PA, built by Zaveta Custom Homes, photographed by OM Media as it neared completion.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2024",
      date: "2024-11-07",
      source: { system: "hdphotohub", siteId: 1827949 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this New Hope manor for Zaveta Custom Homes in November 2024, as the build neared completion.",
    "The photos show the stately white home on its open hillside, a white kitchen with a large island and chandelier, framed attic spaces and a wide-open lower level with wood floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Large white manor house with dormers on a newly graded lot"),
    image("main", "02-photo-02.jpg", "Aerial view of the manor on an open, rolling hillside"),
    image("main", "03-photo-03.jpg", "White kitchen with a large island and chandelier under construction"),
    image("main", "04-photo-04.jpg", "Framed attic space with exposed wood studs and sheathing"),
    image("main", "05-photo-05.jpg", "Kitchen with white cabinetry, an island and glass-front uppers"),
    image("main", "06-photo-06.jpg", "Aerial view of the site during construction"),
    image("main", "07-photo-07.jpg", "Open lower level with wood floors, wrapped posts and recessed lighting"),
    image("main", "08-photo-08.jpg", "Spacious lower level with wood floors and a staircase"),
  ],
};
