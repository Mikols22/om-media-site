import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/611-weymouth-ct-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/611-weymouth-ct-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/611-weymouth-ct-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "611-weymouth-ct-new-hope",
  title: "611 Weymouth Ct, New Hope",
  description:
    "Real estate photography of 611 Weymouth Ct, a traditional home with a curved staircase, formal dining room and pond views in New Hope, PA, listed by Stefan Dahlmark.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-25",
      source: { system: "hdphotohub", siteId: 261354 },
    },
  ],

  address: "611 Weymouth Ct, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 611 Weymouth Ct in New Hope in May 2021.",
    "A two-story foyer with a curved staircase, a formal dining room, a custom walk-in closet and a view across a pond stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story foyer with a curved staircase and green front door"),
    image("main", "02-photo-02.jpg", "Living room with traditional furniture and a patterned rug"),
    image("main", "03-photo-03.jpg", "Pond surrounded by green lawn and trees"),
    image("main", "04-photo-04.jpg", "Formal dining room with a wood table and chandelier"),
    image("main", "05-photo-05.jpg", "Bedroom with coral walls and a patterned bedspread"),
    image("main", "06-photo-06.jpg", "Walk-in closet with wood shelving and hanging rails"),
    image("main", "07-photo-07.jpg", "Side of the home framed by a flowering tree"),
    image("main", "08-photo-08.jpg", "Home with a two-car garage on a cul-de-sac"),
  ],
};
