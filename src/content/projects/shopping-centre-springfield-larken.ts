import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shopping-centre-springfield-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shopping-centre-springfield-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shopping-centre-springfield-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "shopping-centre-springfield-larken",
  title: "A Shopping Centre — Springfield",
  description:
    "Commercial photography of a shopping centre and office building in Springfield, NJ, for Larken Associates, photographed by OM Media from the ground and the air.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-23",
      source: { system: "hdphotohub", siteId: 1152027 },
    },
  ],

  locality: "Springfield, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "OM Media photographed this Springfield shopping centre for Larken Associates in October 2023.",
    "The photos show the retail storefronts and parking field, a pylon sign at the entrance, a Sherwin-Williams storefront and aerial views of the adjoining office building.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Shopping centre storefronts behind a full parking lot"),
    image("main", "02-photo-02.jpg", "Row of retail storefronts with parked cars"),
    image("main", "03-photo-03.jpg", "Storefronts including a Dollar Tree under a sunny sky"),
    image("main", "04-photo-04.jpg", "Retail row with green awnings and parking spaces"),
    image("main", "05-photo-05.jpg", "Pylon sign at the shopping centre entrance"),
    image("main", "06-photo-06.jpg", "Sherwin-Williams Paints storefront"),
    image("main", "07-photo-07.jpg", "Aerial view of the shopping centre and its parking lot"),
    image("main", "08-photo-08.jpg", "Aerial view of a multi-storey office building surrounded by trees"),
  ],
};
