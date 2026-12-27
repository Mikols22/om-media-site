import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-september-2022-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-september-2022-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-september-2022-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-september-2022-2",
  title: "A Crisp Colonial with a Garden Porch — Doylestown",
  description:
    "Real estate photography of a white colonial with a home office, dining room and covered porch in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-08",
      source: { system: "hdphotohub", siteId: 745872 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown, PA home in September 2022.",
    "The photos show a home office, a living room with a tufted ottoman, a dining room with black china cabinets, a porch overlooking the lawn and a brick-and-siding exterior.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home office with two desks and windows"),
    image("main", "02-photo-02.jpg", "Bathroom with a window and toilet"),
    image("main", "03-photo-03.jpg", "Living room with white sofas and a tufted ottoman"),
    image("main", "04-photo-04.jpg", "Dining room with black china cabinets and a chandelier"),
    image("main", "05-photo-05.jpg", "Covered porch overlooking a green lawn"),
    image("main", "06-photo-06.jpg", "Staircase with framed photos"),
    image("main", "07-photo-07.jpg", "White colonial among tall trees"),
    image("main", "08-photo-08.jpg", "Brick-and-siding exterior with a planter"),
  ],
};
