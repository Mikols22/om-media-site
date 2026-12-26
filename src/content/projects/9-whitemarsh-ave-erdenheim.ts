import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/9-whitemarsh-ave-erdenheim";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/9-whitemarsh-ave-erdenheim/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/9-whitemarsh-ave-erdenheim.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "9-whitemarsh-ave-erdenheim",
  title: "9 Whitemarsh Ave, Erdenheim",
  description:
    "Real estate photography of 9 Whitemarsh Ave, a charming home with lush gardens in Erdenheim, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-21",
      source: { system: "hdphotohub", siteId: 905481 },
    },
  ],

  address: "9 Whitemarsh Ave, Erdenheim, PA",
  locality: "Erdenheim, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 9 Whitemarsh Ave in April 2023.",
    "The listing shows a flowering front garden, a cozy living room by the stairs, a white kitchen, cheerful bedrooms and a broad green back yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey home with flowering shrubs and a front garden in Erdenheim"),
    image("main", "02-photo-02.jpg", "Landscaped garden path beside the house"),
    image("main", "03-photo-03.jpg", "Living room with hardwood floors, a white sofa and staircase"),
    image("main", "04-photo-04.jpg", "White kitchen with a gas range and breakfast table"),
    image("main", "05-photo-05.jpg", "Bedroom with a floral quilt and window"),
    image("main", "06-photo-06.jpg", "Pink-walled bedroom with a blue rocking chair"),
    image("main", "07-photo-07.jpg", "Finished lower level with a desk and laundry area"),
    image("main", "08-photo-08.jpg", "Broad green back yard with young trees"),
  ],
};
