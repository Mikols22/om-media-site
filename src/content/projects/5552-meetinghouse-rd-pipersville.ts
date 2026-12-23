import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5552-meetinghouse-rd-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5552-meetinghouse-rd-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5552-meetinghouse-rd-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5552-meetinghouse-rd-pipersville",
  title: "5552 Meetinghouse Rd, Pipersville",
  description:
    "Real estate photography of 5552 Meetinghouse Rd, a stone farmhouse with beamed interiors and a pool on rolling acreage in Pipersville, PA, listed by Ali Jankowski and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-08",
      source: { system: "hdphotohub", siteId: 1357519 },
    },
  ],

  address: "5552 Meetinghouse Rd, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 5552 Meetinghouse Rd in April 2024.",
    "The photos show a fieldstone farmhouse, a kitchen with warm wood cabinetry, living spaces with exposed wood beams, a pool and aerial views over open fields and countryside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Fieldstone farmhouse with a front walk and lawn"),
    image("main", "02-photo-02.jpg", "Kitchen with wood cabinets and stainless appliances"),
    image("main", "03-photo-03.jpg", "Living room with exposed beams and blue sofas"),
    image("main", "04-photo-04.jpg", "Bedroom with wood beams and a window"),
    image("main", "05-photo-05.jpg", "Covered pool beside the stone house"),
    image("main", "06-photo-06.jpg", "Aerial view of the property and rolling fields"),
    image("main", "07-photo-07.jpg", "Aerial view of the home and pool among lawns"),
    image("main", "08-photo-08.jpg", "Aerial view of open countryside around the home"),
  ],
};
