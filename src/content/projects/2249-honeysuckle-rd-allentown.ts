import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2249-honeysuckle-rd-allentown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2249-honeysuckle-rd-allentown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2249-honeysuckle-rd-allentown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2249-honeysuckle-rd-allentown",
  title: "2249 Honeysuckle Rd, Allentown",
  description:
    "Real estate photography of 2249 Honeysuckle Rd, a home with a stone fireplace and wooded deck in Allentown, PA, listed by Sky Kiziltug and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-21",
      source: { system: "hdphotohub", siteId: 299826 },
    },
  ],

  address: "2249 Honeysuckle Rd, Allentown, PA",
  locality: "Allentown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sky Kiziltug",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Allentown listing in June 2021. The photos show a bright living room, a deck in the trees, aerial views of the home on its wooded lot and a stone fireplace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a ceiling fan and bright windows"),
    image("main", "02-photo-02.jpg", "Deck with a dining set among trees"),
    image("main", "03-photo-03.jpg", "Home with a stone patio"),
    image("main", "04-photo-04.jpg", "Aerial view of the home on its wooded lot"),
    image("main", "05-photo-05.jpg", "Aerial view of the property among trees"),
    image("main", "06-photo-06.jpg", "Deck view into the woods"),
    image("main", "07-photo-07.jpg", "Dining area with a chandelier"),
    image("main", "08-photo-08.jpg", "Stone fireplace with a glowing fire"),
  ],
};
