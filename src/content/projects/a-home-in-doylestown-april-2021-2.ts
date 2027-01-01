import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-april-2021-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-april-2021-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-april-2021-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-april-2021-2",
  title: "A Double-Porch Home in Town — Doylestown",
  description:
    "Photography of a grey in-town home with double front porches, an open kitchen and a picket-fenced yard in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-14",
      source: { system: "hdphotohub", siteId: 245408 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown home in April 2021.",
    "Stacked front porches behind a white picket fence, an open kitchen with an island and pendants, a bedroom with a ceiling fan and a porch with Adirondack chairs stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Grey home with double front porches and a white picket fence"),
    image("main", "02-photo-02.jpg", "Kitchen and dining area with a chandelier and island stools"),
    image("main", "03-photo-03.jpg", "Kitchen with grey cabinets and pendant lights"),
    image("main", "04-photo-04.jpg", "Bedroom with a ceiling fan and wood dresser"),
    image("main", "05-photo-05.jpg", "Upper porch with red Adirondack chairs"),
    image("main", "06-photo-06.jpg", "Bathroom with a double vanity and wall sconces"),
    image("main", "07-photo-07.jpg", "Open living room with pendant lights over a breakfast bar"),
    image("main", "08-photo-08.jpg", "Rear of the home with a two-car garage"),
  ],
};
