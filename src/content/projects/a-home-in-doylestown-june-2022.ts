import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-june-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-june-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-june-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-june-2022",
  title: "A Resort-Style Pool Home — Doylestown",
  description:
    "Interior and exterior photography of a colonial with a freeform pool and covered patio in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-15",
      source: { system: "hdphotohub", siteId: 614759 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown home in June 2022.",
    "The photos show a colonial with a three-car garage, a staircase with wood treads, a kitchen with an island, a pool with a covered patio, built-in shelving, a finished lower level and a stone pool deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial with a three-car garage and front lawn"),
    image("main", "02-photo-02.jpg", "Wood staircase beside a sliding door"),
    image("main", "03-photo-03.jpg", "Kitchen with dark counters and stainless appliances"),
    image("main", "04-photo-04.jpg", "Freeform pool with a covered patio"),
    image("main", "05-photo-05.jpg", "Built-in shelving and French doors"),
    image("main", "06-photo-06.jpg", "Lower-level lounge with a sectional"),
    image("main", "07-photo-07.jpg", "Bedroom with recessed lighting"),
    image("main", "08-photo-08.jpg", "Pool with stone decking beside the home"),
  ],
};
