import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2242-matts-way-warrington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2242-matts-way-warrington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2242-matts-way-warrington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2242-matts-way-warrington",
  title: "2242 Matts Way, Warrington",
  description:
    "Real estate photography of 2242 Matts Way, a townhome with a stylish living room and a screened porch in Warrington, PA, listed by Kurt Marhefka and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-31",
      source: { system: "hdphotohub", siteId: 1802690 },
    },
  ],

  address: "2242 Matts Way, Warrington, PA",
  locality: "Warrington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2242 Matts Way in October 2024.",
    "The photos show a townhome row with autumn color, a living room with teal chairs and a fireplace, an open kitchen, a home office, a spa-style bath, a navy accent bedroom and a screened porch.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of townhomes with an autumn tree out front"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace, teal armchairs and white built-ins"),
    image("main", "03-photo-03.jpg", "Kitchen with stainless appliances and a patterned upholstered dining set"),
    image("main", "04-photo-04.jpg", "Home office with a desk, monitors and sliding doors"),
    image("main", "05-photo-05.jpg", "Powder room with a pedestal sink and round mirror"),
    image("main", "06-photo-06.jpg", "Bathroom with a soaking tub and a frameless glass shower"),
    image("main", "07-photo-07.jpg", "Bedroom with a navy accent wall and striped bedding"),
    image("main", "08-photo-08.jpg", "Screened porch with green chairs and potted plants"),
  ],
};
