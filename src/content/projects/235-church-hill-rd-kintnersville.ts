import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/235-church-hill-rd-kintnersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/235-church-hill-rd-kintnersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/235-church-hill-rd-kintnersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "235-church-hill-rd-kintnersville",
  title: "235 Church Hill Rd, Kintnersville",
  description:
    "Real estate photography of 235 Church Hill Rd, a farmhouse with a pond, patio and barn on rolling land in Kintnersville, PA, listed by Dana Lansing and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-30",
      source: { system: "hdphotohub", siteId: 595078 },
    },
  ],

  address: "235 Church Hill Rd, Kintnersville, PA",
  locality: "Kintnersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 235 Church Hill Rd in May 2022.",
    "The photos show the farmhouse above a pond, a stone patio, a dining area with a wood door, a kitchen with a breakfast table, a window with countryside views, two bright bedrooms and a timber barn interior.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the farmhouse above a pond"),
    image("main", "02-photo-02.jpg", "Farmhouse with a stone patio"),
    image("main", "03-photo-03.jpg", "Dining area with a wood door and garden view"),
    image("main", "04-photo-04.jpg", "Kitchen with a breakfast table"),
    image("main", "05-photo-05.jpg", "Window framing countryside views"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and white bedding"),
    image("main", "07-photo-07.jpg", "Bedroom with a dresser and patterned rug"),
    image("main", "08-photo-08.jpg", "Timber barn interior"),
  ],
};
