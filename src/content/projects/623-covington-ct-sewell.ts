import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/623-covington-ct-sewell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/623-covington-ct-sewell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/623-covington-ct-sewell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "623-covington-ct-sewell",
  title: "623 Covington Ct, Sewell",
  description:
    "Real estate photography of 623 Covington Ct, a light-blue townhome with a private patio and a fireplace living room in Sewell, NJ, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2025",
      date: "2025-01-03",
      source: { system: "hdphotohub", siteId: 1901611 },
    },
  ],

  address: "623 Covington Ct, Sewell, NJ",
  locality: "Sewell, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 623 Covington Ct in January 2025.",
    "The photos show a light-blue townhome exterior, a covered patio, a living room with a fireplace and sliding doors, a kitchen with white appliances and bright bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Light-blue townhome exterior with a tall evergreen"),
    image("main", "02-photo-02.jpg", "Covered patio beside a sliding glass door"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace, sofa and sliding glass door"),
    image("main", "04-photo-04.jpg", "Living and dining area with a fireplace and wood furniture"),
    image("main", "05-photo-05.jpg", "Kitchen with white cabinets, wood trim and white appliances"),
    image("main", "06-photo-06.jpg", "Bedroom with a wood dresser and a bright window"),
    image("main", "07-photo-07.jpg", "Bathroom with a white vanity and shower curtain"),
    image("main", "08-photo-08.jpg", "Empty room with white closet doors and neutral carpet"),
  ],
};
