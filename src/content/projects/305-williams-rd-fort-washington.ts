import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/305-williams-rd-fort-washington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/305-williams-rd-fort-washington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/305-williams-rd-fort-washington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "305-williams-rd-fort-washington",
  title: "305 Williams Rd, Fort Washington",
  description:
    "Real estate photography of 305 Williams Rd, a white colonial with a stone chimney on wooded grounds in Fort Washington, PA, listed by Wendie Steffens and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-16",
      source: { system: "hdphotohub", siteId: 372646 },
    },
  ],

  address: "305 Williams Rd, Fort Washington, PA",
  locality: "Fort Washington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Fort Washington listing in September 2021. Standouts include a formal dining room with a long table and chandelier, a bright kitchen with a wood-topped island and an aerial view of the leafy, private lot.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Formal dining room with a long wood table, upholstered chairs and chandelier"),
    image("main", "02-photo-02.jpg", "Aerial view of the home surrounded by mature trees and lawn"),
    image("main", "03-photo-03.jpg", "Entry hall with a staircase, framed artwork and oriental rug"),
    image("main", "04-photo-04.jpg", "Kitchen with a wood-topped island, white cabinets and hardwood floors"),
    image("main", "05-photo-05.jpg", "Bright kitchen and breakfast area with French doors"),
    image("main", "06-photo-06.jpg", "Bedroom with a four-poster bed and oriental rug"),
    image("main", "07-photo-07.jpg", "White home with a tall stone chimney and stepping-stone path"),
    image("main", "08-photo-08.jpg", "Detached garage beside the house under tall trees"),
  ],
};
