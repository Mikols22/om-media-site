import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-july-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-july-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-july-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-july-2021",
  title: "A Garden Hideaway With a Pool — Doylestown",
  description:
    "Real estate photography of a home with a free-form pool, covered deck and lush woodland gardens in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-10",
      source: { system: "hdphotohub", siteId: 314707 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown home in July 2021. The photos show a winding drive through mature trees, a sparkling free-form pool, a canopied deck for outdoor dining and garden arbors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Driveway winding through mature trees to the house"),
    image("main", "02-photo-02.jpg", "Home with a steep roofline among greenery"),
    image("main", "03-photo-03.jpg", "Lush wooded garden beside the house"),
    image("main", "04-photo-04.jpg", "Free-form pool with the home beyond"),
    image("main", "05-photo-05.jpg", "Pool steps with potted plants and stone surround"),
    image("main", "06-photo-06.jpg", "Canopied deck with outdoor dining overlooking the pool"),
    image("main", "07-photo-07.jpg", "Garden arbor and gate"),
    image("main", "08-photo-08.jpg", "Garden beds along a red fence"),
  ],
};
