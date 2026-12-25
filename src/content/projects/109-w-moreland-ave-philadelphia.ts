import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/109-w-moreland-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/109-w-moreland-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/109-w-moreland-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "109-w-moreland-ave-philadelphia",
  title: "109 W Moreland Ave, Philadelphia",
  description:
    "Real estate photography of 109 W Moreland Ave, a stucco Tudor with arched porch, stone patio and expansive grounds in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-07",
      source: { system: "hdphotohub", siteId: 983829 },
    },
  ],

  address: "109 W Moreland Ave, Philadelphia, PA",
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
    "OM Media photographed this Philadelphia listing in June 2023.",
    "The photos show a stately home at the end of a fenced drive, an arched stone porch, stone steps through the garden and a large flagstone patio set for dining.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home behind a white fence and long drive"),
    image("main", "02-photo-02.jpg", "Driveway leading up to the house"),
    image("main", "03-photo-03.jpg", "Stucco Tudor with arched porch"),
    image("main", "04-photo-04.jpg", "Stone steps rising through the garden"),
    image("main", "05-photo-05.jpg", "Flagstone patio with dining table"),
    image("main", "06-photo-06.jpg", "Side lawn and rear of the home"),
    image("main", "07-photo-07.jpg", "Patio dining beside the house"),
    image("main", "08-photo-08.jpg", "Fenced drive and front lawn"),
  ],
};
