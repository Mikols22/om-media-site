import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/401-w-moreland-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/401-w-moreland-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/401-w-moreland-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "401-w-moreland-ave-philadelphia",
  title: "401 W Moreland Ave, Philadelphia",
  description:
    "Real estate photography of 401 W Moreland Ave, a stately stone home with formal gardens and a reflecting pool in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-29",
      source: { system: "hdphotohub", siteId: 908858 },
    },
  ],

  address: "401 W Moreland Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 401 W Moreland Ave in March 2023.",
    "The listing shows a grand stone residence with a red front door, landscaped grounds with a round fountain and a long reflecting pool, and stone garden paths under mature trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stately stone home with a red front door in Philadelphia"),
    image("main", "02-photo-02.jpg", "Red front door framed by a white classical surround"),
    image("main", "03-photo-03.jpg", "Stone home seen across the garden"),
    image("main", "04-photo-04.jpg", "Stone home and lawn among mature trees"),
    image("main", "05-photo-05.jpg", "Garden with a round fountain basin before the house"),
    image("main", "06-photo-06.jpg", "Long reflecting pool in the formal gardens"),
    image("main", "07-photo-07.jpg", "Stone steps and path winding through the garden"),
    image("main", "08-photo-08.jpg", "Stone home glimpsed through spring trees"),
  ],
};
