import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5-n-railroad-ave-stockton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5-n-railroad-ave-stockton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5-n-railroad-ave-stockton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5-n-railroad-ave-stockton",
  title: "5 N. Railroad ave, Stockton",
  description:
    "Real estate photography of 5 N. Railroad Ave, a home with a two-storey screened porch and wooded garden in Stockton, NJ, listed by Stefan Dahlmark and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-26",
      source: { system: "hdphotohub", siteId: 982210 },
    },
  ],

  address: "5 N. Railroad ave, Stockton, NJ",
  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Stockton listing in May 2023.",
    "The photos show a white home with stacked screened porches, an aerial view of its leafy setting, a living room with a red sofa, a white kitchen, warm wood floors and a screened porch overlooking the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White home with two-storey screened porch"),
    image("main", "02-photo-02.jpg", "Aerial view of the home among trees"),
    image("main", "03-photo-03.jpg", "Living room with red sofa and white walls"),
    image("main", "04-photo-04.jpg", "Kitchen with white cabinets and island cart"),
    image("main", "05-photo-05.jpg", "Kitchen with white cabinets and window"),
    image("main", "06-photo-06.jpg", "Room with wood floor and window"),
    image("main", "07-photo-07.jpg", "Screened porch with view to trees"),
    image("main", "08-photo-08.jpg", "Garden path under trees beside the house"),
  ],
};
