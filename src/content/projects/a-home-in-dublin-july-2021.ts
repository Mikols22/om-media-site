import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-dublin-july-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-dublin-july-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-dublin-july-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-dublin-july-2021",
  title: "A Cheerful Cape Cod — Dublin",
  description:
    "Real estate photography of a Cape Cod-style home with colourful rooms and a large back yard in Dublin, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-07",
      source: { system: "hdphotohub", siteId: 310802 },
    },
  ],

  locality: "Dublin, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Dublin home in July 2021. The photos show a welcoming front stoop with flowers, a red-walled office, a sunny yellow kitchen and a spacious, tree-shaded yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cape Cod-style home with a flower-lined front walk"),
    image("main", "02-photo-02.jpg", "Front lawn with mature trees"),
    image("main", "03-photo-03.jpg", "Home office with red walls and wood furniture"),
    image("main", "04-photo-04.jpg", "Yellow kitchen with white appliances"),
    image("main", "05-photo-05.jpg", "Bathroom with a tiled shower and vanity"),
    image("main", "06-photo-06.jpg", "Finished lower level with carpet"),
    image("main", "07-photo-07.jpg", "Spacious back yard with shade trees"),
    image("main", "08-photo-08.jpg", "Back yard with a play set beside the house"),
  ],
};
