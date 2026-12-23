import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/31-co-rd-518-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/31-co-rd-518-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/31-co-rd-518-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "31-co-rd-518-princeton",
  title: "31 Co Rd 518, Princeton",
  description:
    "Real estate photography of 31 Co Rd 518, a colonial with an updated white kitchen on a wooded lot in Princeton, NJ, listed by Amanda Botwood and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-23",
      source: { system: "hdphotohub", siteId: 1327174 },
    },
  ],

  address: "31 Co Rd 518, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Amanda Botwood",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 31 Co Rd 518 in February 2024.",
    "The photos show a gray colonial with a covered porch, a white kitchen with an island and stainless appliances, a formal dining room, light-filled bedrooms, a lower level with wood beams and a drive through the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Gray colonial with a covered front porch"),
    image("main", "02-photo-02.jpg", "White kitchen with a breakfast table and chandelier"),
    image("main", "03-photo-03.jpg", "White kitchen with stainless appliances"),
    image("main", "04-photo-04.jpg", "Dining room with a wood hutch and chandelier"),
    image("main", "05-photo-05.jpg", "Bedroom with teal bedding and blue walls"),
    image("main", "06-photo-06.jpg", "Bedroom with a four-poster bed"),
    image("main", "07-photo-07.jpg", "Lower level with exposed wood beams"),
    image("main", "08-photo-08.jpg", "Driveway winding through the woods"),
  ],
};
