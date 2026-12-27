import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/202-w-rittenhouse-square-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/202-w-rittenhouse-square-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/202-w-rittenhouse-square-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "202-w-rittenhouse-square-philadelphia",
  title: "202 W Rittenhouse Square, Philadelphia",
  description:
    "Real estate photography of 202 W Rittenhouse Square, a high-rise condominium with corner windows and skyline views in Philadelphia, PA, listed by Kristen Foote and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-14",
      source: { system: "hdphotohub", siteId: 745909 },
    },
  ],

  address: "202 W Rittenhouse Square, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kristen Foote",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 202 W Rittenhouse Square in September 2022.",
    "The photos show corner windows framing Center City views, an open living area, a bedroom with a pink throw and a modern kitchen with a wood island.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry with wood-panelled doors"),
    image("main", "02-photo-02.jpg", "Open living area with orange chairs and city views"),
    image("main", "03-photo-03.jpg", "Bedroom with a pink throw and corner windows"),
    image("main", "04-photo-04.jpg", "Home office with corner windows over the skyline"),
    image("main", "05-photo-05.jpg", "Dining area with stools and city view"),
    image("main", "06-photo-06.jpg", "Bedroom corner with wood trim"),
    image("main", "07-photo-07.jpg", "Kitchen with a wood island and white counters"),
    image("main", "08-photo-08.jpg", "Hallway with wood doors"),
  ],
};
