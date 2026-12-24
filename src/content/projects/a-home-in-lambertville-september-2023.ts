import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-lambertville-september-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-lambertville-september-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-lambertville-september-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-lambertville-september-2023",
  title: "A Lush Garden Cottage — Lambertville",
  description:
    "Photography of a white cottage with a lush garden, a plant-filled porch and a secluded patio in Lambertville, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-07",
      source: { system: "hdphotohub", siteId: 1126281 },
    },
  ],

  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Lambertville home in September 2023.",
    "The photos show a white cottage behind a brick path, a front entrance framed by ferns and tropical plants, a covered porch with hanging ferns and wicker seating, and a private garden patio with an umbrella table and birdbath.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White cottage behind a brick path and greenery"),
    image("main", "02-photo-02.jpg", "Front entrance framed by ferns and tropical plants"),
    image("main", "03-photo-03.jpg", "Brick steps lined with lush potted plants"),
    image("main", "04-photo-04.jpg", "Covered porch with hanging ferns and wicker chairs"),
    image("main", "05-photo-05.jpg", "Porch seating area surrounded by greenery"),
    image("main", "06-photo-06.jpg", "Open French doors looking into the home"),
    image("main", "07-photo-07.jpg", "Garden patio with an umbrella table among trees"),
    image("main", "08-photo-08.jpg", "Garden with a birdbath and dense greenery"),
  ],
};
