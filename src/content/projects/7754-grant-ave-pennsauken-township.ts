import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7754-grant-ave-pennsauken-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7754-grant-ave-pennsauken-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7754-grant-ave-pennsauken-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7754-grant-ave-pennsauken-township",
  title: "7754 Grant Ave, Pennsauken Township",
  description:
    "Real estate photography of 7754 Grant Ave, a two-storey home with a large green backyard in Pennsauken Township, NJ, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-20",
      source: { system: "hdphotohub", siteId: 1048045 },
    },
  ],

  address: "7754 Grant Ave, Pennsauken Township, NJ",
  locality: "Pennsauken Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Pennsauken Township listing in July 2023.",
    "The photos show a well-kept exterior with mature trees, a hardwood staircase, an open living room, a lavender dining area beside the kitchen and a deep, leafy backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey home with front lawn and mature trees"),
    image("main", "02-photo-02.jpg", "Entry hall with hardwood staircase"),
    image("main", "03-photo-03.jpg", "Living room with sectional sofa and patterned rug"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets opening to a lavender dining area"),
    image("main", "05-photo-05.jpg", "Dining area with lavender walls and sliding door to the yard"),
    image("main", "06-photo-06.jpg", "Bathroom with wood vanity and floral shower curtain"),
    image("main", "07-photo-07.jpg", "Bedroom with wood dresser and window"),
    image("main", "08-photo-08.jpg", "Large green backyard bordered by trees"),
  ],
};
