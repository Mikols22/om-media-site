import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-haddonfield-september-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-haddonfield-september-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-haddonfield-september-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-haddonfield-september-2022",
  title: "A Charming Village Home — Haddonfield",
  description:
    "Real estate photography of a charming home with a sunlit enclosed porch and hardwood floors in Haddonfield, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-29",
      source: { system: "hdphotohub", siteId: 747980 },
    },
  ],

  locality: "Haddonfield, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Haddonfield home in September 2022.",
    "The photos show a white home behind a leafy garden, a cosy living room, a wood kitchen, a serene bedroom and a bright enclosed porch.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White home behind a leafy front garden"),
    image("main", "02-photo-02.jpg", "Living room with a staircase and wall-mounted TV"),
    image("main", "03-photo-03.jpg", "Sitting area with a leather sofa and wide windows"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and stainless appliances"),
    image("main", "05-photo-05.jpg", "Bedroom with grey bedding and a tufted headboard"),
    image("main", "06-photo-06.jpg", "Bright room with hardwood floors and a window"),
    image("main", "07-photo-07.jpg", "Enclosed porch lined with windows"),
    image("main", "08-photo-08.jpg", "Rear of the home with a lattice-fenced yard"),
  ],
};
