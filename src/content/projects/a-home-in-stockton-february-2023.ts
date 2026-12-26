import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-stockton-february-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-stockton-february-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-stockton-february-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-stockton-february-2023",
  title: "A Modern Farmhouse in the Woods — Stockton",
  description:
    "Real estate photography of a renovated green farmhouse on a wooded lot in Stockton, NJ, with a white kitchen, light oak floors and a modern bath, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-24",
      source: { system: "hdphotohub", siteId: 844205 },
    },
  ],

  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Stockton home in February 2023.",
    "The photos show a dark-green farmhouse among tall trees, an airy beamed living room, a farmhouse dining table, a white kitchen with open shelving and a bath with warm wood and black fixtures.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Dark-green farmhouse on a wooded lot in Stockton"),
    image("main", "02-photo-02.jpg", "Living room with a beamed ceiling, grey sofa and oak floors"),
    image("main", "03-photo-03.jpg", "Dining area with a long wood table and pendant light"),
    image("main", "04-photo-04.jpg", "White kitchen with an island, stools and open shelving"),
    image("main", "05-photo-05.jpg", "Bedroom with black-framed windows and wood furniture"),
    image("main", "06-photo-06.jpg", "Bathroom with a wood double vanity and glass shower"),
    image("main", "07-photo-07.jpg", "Farmhouse seen through the trees"),
    image("main", "08-photo-08.jpg", "Wooded grounds with a lawn in late winter"),
  ],
};
