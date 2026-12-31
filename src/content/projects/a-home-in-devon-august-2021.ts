import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-devon-august-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-devon-august-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-devon-august-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-devon-august-2021",
  title: "A Leafy Garden Condo — Devon",
  description:
    "Real estate photography of a bright condo with a treetop balcony in a landscaped community with garden plots in Devon, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-25",
      source: { system: "hdphotohub", siteId: 355161 },
    },
  ],

  locality: "Devon, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Devon home in August 2021. The photos show an open living and dining space, a covered balcony looking into the trees, a warm wood kitchen and a leafy community with garden plots.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey building among lush trees with a green lawn"),
    image("main", "02-photo-02.jpg", "Open living and dining room with a grey sectional and light floors"),
    image("main", "03-photo-03.jpg", "Covered balcony with a black railing overlooking treetops"),
    image("main", "04-photo-04.jpg", "Kitchen with honey wood cabinets and white appliances"),
    image("main", "05-photo-05.jpg", "Bedroom with a cushioned bed, dresser and bright window"),
    image("main", "06-photo-06.jpg", "Home office with a desk, monitor and wall banners"),
    image("main", "07-photo-07.jpg", "Community garden plots beside the residential buildings"),
    image("main", "08-photo-08.jpg", "Landscaped community entrance with a stone sign and lamp post"),
  ],
};
