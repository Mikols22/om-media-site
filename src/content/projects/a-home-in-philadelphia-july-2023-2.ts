import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-july-2023-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-july-2023-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-july-2023-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-july-2023-2",
  title: "A Classic City Condo with Skyline Views — Philadelphia",
  description:
    "Photography of a condo in a classic Philadelphia apartment building, with hardwood floors, a slate-grey accent wall and city views, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-24",
      source: { system: "hdphotohub", siteId: 1065006 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia condo in July 2023.",
    "Highlights include the building's glass-canopied entrance, an open living and dining room with a grey accent wall and teal sofa, a wood-cabinet kitchen and a view across the city's brick towers.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Building entrance with glass canopy and wooden doors"),
    image("main", "02-photo-02.jpg", "Lobby with elevator doors and polished floor"),
    image("main", "03-photo-03.jpg", "Open studio area with bed, ceiling fan and teal sofa"),
    image("main", "04-photo-04.jpg", "Living and dining area with grey accent wall and teal sofa"),
    image("main", "05-photo-05.jpg", "Living room with mirror, grey wall and hardwood floors"),
    image("main", "06-photo-06.jpg", "Kitchen with wood cabinets, granite counters and stainless microwave"),
    image("main", "07-photo-07.jpg", "Walk-in closet with white shelving"),
    image("main", "08-photo-08.jpg", "View of neighbouring brick high-rises"),
  ],
};
