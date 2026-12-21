import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/270-rocksville-rd-holland";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/270-rocksville-rd-holland/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/270-rocksville-rd-holland.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "270-rocksville-rd-holland",
  title: "270 Rocksville Rd, Holland",
  description:
    "Real estate photography of 270 Rocksville Rd, a ranch home on wooded acreage with rolling countryside views in Holland, PA, listed by Lisa Povlow and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2025",
      date: "2025-07-08",
      source: { system: "hdphotohub", siteId: 2350304 },
    },
  ],

  address: "270 Rocksville Rd, Holland, PA",
  locality: "Holland, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 270 Rocksville Rd in Holland in July 2025.",
    "The aerial photos show the property set among dense woods and fields, alongside views of the single-story home and its split-rail-fenced meadow.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view over green woodland and fields toward the horizon"),
    image("main", "02-photo-02.jpg", "Aerial view of wooded hillside and a clearing on the property"),
    image("main", "03-photo-03.jpg", "Overhead aerial view of dense tree canopy"),
    image("main", "04-photo-04.jpg", "Aerial view of the home and lawn at the edge of the woods"),
    image("main", "05-photo-05.jpg", "Single-story home with a green lawn framed by trees"),
    image("main", "06-photo-06.jpg", "Side view of the single-story home and driveway"),
    image("main", "07-photo-07.jpg", "Aerial view of rolling fields and woods under a blue sky"),
    image("main", "08-photo-08.jpg", "Meadow with a split-rail fence and a tree line beyond"),
  ],
};
