import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2226-latona-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2226-latona-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2226-latona-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2226-latona-st-philadelphia",
  title: "2226 Latona St, Philadelphia",
  description:
    "Real estate photography of 2226 Latona St, a modern rowhome with a walk-in closet and a private patio in Philadelphia, PA, listed by Caitlin Deppeler and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-31",
      source: { system: "hdphotohub", siteId: 1079367 },
    },
  ],

  address: "2226 Latona St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caitlin Deppeler",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2226 Latona St in August 2023.",
    "The photos show the home on a street of brick rowhomes, aerial views of the block, a living room with mid-century furniture, a clean bath, a large walk-in closet, a rooftop deck and a fenced patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Street of brick and modern rowhomes"),
    image("main", "02-photo-02.jpg", "Aerial view of the rowhome block"),
    image("main", "03-photo-03.jpg", "Overhead aerial view of the rooftops"),
    image("main", "04-photo-04.jpg", "Living room with a mid-century credenza and white sofa"),
    image("main", "05-photo-05.jpg", "Bathroom with a white vanity"),
    image("main", "06-photo-06.jpg", "Walk-in closet with shelving and hanging clothes"),
    image("main", "07-photo-07.jpg", "Rooftop deck with a city skyline view"),
    image("main", "08-photo-08.jpg", "Fenced patio behind the home"),
  ],
};
