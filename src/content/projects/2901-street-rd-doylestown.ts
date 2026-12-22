import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2901-street-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2901-street-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2901-street-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2901-street-rd-doylestown",
  title: "2901 Street Rd, Doylestown",
  description:
    "Real estate photography of 2901 Street Rd, a home on landscaped grounds with a fireplace living room in Doylestown, PA, listed by Louise Williamson and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-02",
      source: { system: "hdphotohub", siteId: 1693365 },
    },
  ],

  address: "2901 Street Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Louise Williamson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2901 Street Rd in September 2024.",
    "The photos show the home beneath mature trees, an entry with a white staircase, a kitchen with wood cabinets, a living room with a fireplace and patterned rug, cozy bedrooms and drone views over the green grounds.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home and garage set beneath mature trees"),
    image("main", "02-photo-02.jpg", "Entry with a white staircase and closet"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and white appliances"),
    image("main", "04-photo-04.jpg", "Living room with a fireplace and blue patterned rug"),
    image("main", "05-photo-05.jpg", "Bedroom with a leather recliner and patterned rug"),
    image("main", "06-photo-06.jpg", "Bedroom with a sleigh bed and white bedding"),
    image("main", "07-photo-07.jpg", "Home with a picket fence and mature tree"),
    image("main", "08-photo-08.jpg", "Overhead aerial view of the lush green grounds"),
  ],
};
