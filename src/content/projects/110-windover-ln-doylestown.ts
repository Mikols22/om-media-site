import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/110-windover-ln-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/110-windover-ln-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/110-windover-ln-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "110-windover-ln-doylestown",
  title: "110 Windover Ln, Doylestown",
  description:
    "Real estate photography of 110 Windover Ln, a home on a wooded lot with a gallery-wall family room, four-poster bedroom and home gym in Doylestown, PA, listed by Jeff Lavine. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2020",
      date: "2020-12-15",
      source: { system: "hdphotohub", siteId: 186800 },
    },
  ],

  address: "110 Windover Ln, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 110 Windover Ln for Jeff Lavine in December 2020.",
    "The photos show a tree-lined drive, a vaulted family room with a gallery wall and skylights, restful bedrooms and a home gym.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Tree-lined driveway leading to the home"),
    image("main", "02-photo-02.jpg", "Foyer with a white staircase and glass front door"),
    image("main", "03-photo-03.jpg", "Carved antique wood cabinet detail"),
    image("main", "04-photo-04.jpg", "Vaulted family room with a gallery wall and skylights"),
    image("main", "05-photo-05.jpg", "Bedroom with a four-poster bed and hardwood floors"),
    image("main", "06-photo-06.jpg", "Bedroom with light blue walls and a TV"),
    image("main", "07-photo-07.jpg", "Home gym with exercise equipment"),
    image("main", "08-photo-08.jpg", "Home at the end of a wooded driveway"),
  ],
};
