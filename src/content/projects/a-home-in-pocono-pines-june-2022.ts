import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-pocono-pines-june-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-pocono-pines-june-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-pocono-pines-june-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-pocono-pines-june-2022",
  title: "A Cedar Retreat in the Woods — Pocono Pines",
  description:
    "Interior and exterior photography of a cedar-sided home with a screened porch among the trees in Pocono Pines, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-07",
      source: { system: "hdphotohub", siteId: 586802 },
    },
  ],

  locality: "Pocono Pines, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Pocono Pines home in June 2022.",
    "The photos show a cedar home in the woods, a screened porch with teal seating, a bright bath, a dining room with a scenic mural and a wood-ceilinged sunroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cedar-sided home among tall trees"),
    image("main", "02-photo-02.jpg", "Screened porch with a teal dining set"),
    image("main", "03-photo-03.jpg", "Cedar roofline among the trees"),
    image("main", "04-photo-04.jpg", "Bathroom with a tiled shower"),
    image("main", "05-photo-05.jpg", "Dining room with a large scenic artwork"),
    image("main", "06-photo-06.jpg", "Sunroom with a wood ceiling and windows"),
    image("main", "07-photo-07.jpg", "Bathroom with a wood vanity and shower"),
    image("main", "08-photo-08.jpg", "Interior of the Pocono Pines home"),
  ],
};
