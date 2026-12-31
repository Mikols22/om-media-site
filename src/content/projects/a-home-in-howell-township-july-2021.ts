import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-howell-township-july-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-howell-township-july-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-howell-township-july-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-howell-township-july-2021",
  title: "A Garden Estate With a Greenhouse — Howell Township",
  description:
    "Real estate photography of a property with formal gardens, a long glass greenhouse and wooded acreage in Howell Township, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-16",
      source: { system: "hdphotohub", siteId: 321986 },
    },
  ],

  locality: "Howell Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Howell Township property in July 2021. The photos show a shingled house surrounded by planted beds, a glass greenhouse with a long dining table, formal garden paths and an aerial view of the land.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Shingled house with a gravel drive and gardens"),
    image("main", "02-photo-02.jpg", "Garden beds and a hoop house on the grounds"),
    image("main", "03-photo-03.jpg", "Stone patio with a fountain and potted plants"),
    image("main", "04-photo-04.jpg", "Glass greenhouse with a long dining table among plants"),
    image("main", "05-photo-05.jpg", "Formal garden with a trellis obelisk and clipped hedges"),
    image("main", "06-photo-06.jpg", "Garden rows and greenhouse beside the shingled house"),
    image("main", "07-photo-07.jpg", "Living room with a fireplace and wall-mounted TV"),
    image("main", "08-photo-08.jpg", "Aerial view of the property surrounded by woods"),
  ],
};
