import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1057-crossing-farm-ln-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1057-crossing-farm-ln-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1057-crossing-farm-ln-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1057-crossing-farm-ln-washington-crossing",
  title: "1057 Crossing Farm Ln, Washington Crossing",
  description:
    "Real estate photography of 1057 Crossing Farm Ln, a cape-style home with beamed rooms and landscaped wooded grounds in Washington Crossing, PA, listed by Gina Spaziano and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-25",
      source: { system: "hdphotohub", siteId: 983790 },
    },
  ],

  address: "1057 Crossing Farm Ln, Washington Crossing, PA",
  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Washington Crossing listing in May 2023.",
    "The photos show a dormered home surrounded by gardens, an aerial view over the wooded countryside, a living room with blue armchairs, a beamed kitchen with a brick hearth and bright bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Dormered home with landscaped gardens"),
    image("main", "02-photo-02.jpg", "Aerial view of wooded countryside"),
    image("main", "03-photo-03.jpg", "Living room with blue armchairs"),
    image("main", "04-photo-04.jpg", "Beamed kitchen with brick hearth and breakfast table"),
    image("main", "05-photo-05.jpg", "Bathroom with white double vanity"),
    image("main", "06-photo-06.jpg", "Bedroom with quilt and sloped ceiling"),
    image("main", "07-photo-07.jpg", "Home among trees and garden beds"),
    image("main", "08-photo-08.jpg", "Garage wing with dormer and gardens"),
  ],
};
