import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/133-stony-meadow-ln-madison-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/133-stony-meadow-ln-madison-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/133-stony-meadow-ln-madison-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "133-stony-meadow-ln-madison-township",
  title: "133 Stony Meadow Ln, Madison Township",
  description:
    "Real estate photography of 133 Stony Meadow Ln, a brick home with an outdoor kitchen and pool on a wooded hillside in Madison Township, PA, listed by Bernadette Rabel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-16",
      source: { system: "hdphotohub", siteId: 1479217 },
    },
  ],

  address: "133 Stony Meadow Ln, Madison Township, PA",
  locality: "Madison Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Bernadette Rabel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 133 Stony Meadow Ln in May 2024.",
    "The photos show a brick-front home on a wide lawn, a formal dining room with a china cabinet, a vaulted family room with arched windows and a fireplace, a stone outdoor kitchen and aerial views over the pool and hills.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front home with a broad lawn and landscaped beds"),
    image("main", "02-photo-02.jpg", "Formal dining room with a carved table and china cabinet"),
    image("main", "03-photo-03.jpg", "Vaulted family room with arched windows and a fireplace"),
    image("main", "04-photo-04.jpg", "Bathroom with a granite vanity and blue trim"),
    image("main", "05-photo-05.jpg", "Bedroom with a dark wood dresser and ceiling fan"),
    image("main", "06-photo-06.jpg", "Brick outdoor kitchen on a patio beside the home"),
    image("main", "07-photo-07.jpg", "Aerial view of the property among rolling wooded hills"),
    image("main", "08-photo-08.jpg", "Aerial view of the backyard pool and patio"),
  ],
};
