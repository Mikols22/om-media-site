import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/336-e-dark-hollow-rd-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/336-e-dark-hollow-rd-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/336-e-dark-hollow-rd-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "336-e-dark-hollow-rd-pipersville",
  title: "336 E Dark Hollow Rd, Pipersville",
  description:
    "Real estate photography of 336 E Dark Hollow Rd, a country property with rolling fields, a red cottage and outbuildings in Pipersville, PA, listed by Lisa Povlow and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-13",
      source: { system: "hdphotohub", siteId: 880391 },
    },
    {
      id: "s800073",
      label: "December 2022",
      date: "2022-12-05",
      source: { system: "hdphotohub", siteId: 800073 },
    },
  ],

  address: "336 E Dark Hollow Rd, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 336 E Dark Hollow Rd in December 2022 and April 2023.",
    "The listing shows aerial views over rolling Bucks County farmland, a warm beamed great room with a stone fireplace, a red cottage, a row of evergreens and a teal garden shed.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of rolling fields and hedgerows around the property"),
    image("main", "02-photo-02.jpg", "Home with a front lawn and landscaped beds"),
    image("main", "03-photo-03.jpg", "Kitchen and dining area with a breakfast table"),
    image("main", "04-photo-04.jpg", "Living room with a sofa, ceiling fan and windows"),
    image("main", "05-photo-05.jpg", "Grey barn-style outbuilding with a lower-level porch"),
    image("main", "06-photo-06.jpg", "Dining nook with a round table and window"),
    image("main", "07-photo-07.jpg", "Beamed great room with a stone fireplace and red armchair"),
    image("main", "08-photo-08.jpg", "Open green field on the property"),
    image("s800073", "01-photo-01.jpg", "Aerial view of the red cottage and surrounding land"),
    image("s800073", "02-photo-02.jpg", "Aerial view across the countryside to the horizon"),
    image("s800073", "03-photo-03.jpg", "Aerial view of the home, garden plots and outbuildings"),
    image("s800073", "04-photo-04.jpg", "Red cottage with white trim and a gabled roof"),
    image("s800073", "05-photo-05.jpg", "Row of evergreen trees on the grounds"),
    image("s800073", "06-photo-06.jpg", "Teal garden shed with a wood door"),
    image("s800073", "07-photo-07.jpg", "Cozy interior with wood walls and a red rug"),
  ],
};
