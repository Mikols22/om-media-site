import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/145-old-new-rd-warrington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/145-old-new-rd-warrington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/145-old-new-rd-warrington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "145-old-new-rd-warrington",
  title: "145 Old New Rd, Warrington",
  description:
    "Real estate photography of 145 Old New Rd, a colonial home with a large yard in Warrington, PA, listed by Jeff Lavine and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-13",
      source: { system: "hdphotohub", siteId: 870453 },
    },
  ],

  address: "145 Old New Rd, Warrington, PA",
  locality: "Warrington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 145 Old New Rd in March 2023.",
    "The listing shows a white colonial with a covered porch, a red-walled primary bedroom, a family room open to the stairs, a kitchen with an exposed brick column and a broad back yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial with a covered porch in Warrington"),
    image("main", "02-photo-02.jpg", "Bedroom with red walls and a wood bed"),
    image("main", "03-photo-03.jpg", "Family room with recliners and a patterned rug"),
    image("main", "04-photo-04.jpg", "Kitchen with an exposed brick column and wood cabinets"),
    image("main", "05-photo-05.jpg", "Dining room with a chandelier and bay window"),
    image("main", "06-photo-06.jpg", "Kitchen with cherry cabinets and stainless-steel appliances"),
    image("main", "07-photo-07.jpg", "Bedroom with grey walls and a window"),
    image("main", "08-photo-08.jpg", "Broad back yard with trees behind the home"),
  ],
};
