import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7290-mill-spring-dr-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7290-mill-spring-dr-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7290-mill-spring-dr-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7290-mill-spring-dr-ambler",
  title: "7290 Mill Spring Dr, Ambler",
  description:
    "Real estate photography of 7290 Mill Spring Dr, a home with a pool, landscaped gardens and fireside rooms on a wooded lot in Ambler, PA, listed by Wendie Steffens and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-18",
      source: { system: "hdphotohub", siteId: 956896 },
    },
  ],

  address: "7290 Mill Spring Dr, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Ambler listing in May 2023.",
    "The photos show the home tucked among mature trees, a garden bench under shade, a beamed living room with fireplace, a yellow dining room with a grand piano, a mint-green butler's pantry and a pool lined with lounge chairs.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home among mature trees"),
    image("main", "02-photo-02.jpg", "Garden bench in a shaded yard"),
    image("main", "03-photo-03.jpg", "Living room with beamed ceiling and fireplace"),
    image("main", "04-photo-04.jpg", "Dining room with yellow walls, fireplace and piano"),
    image("main", "05-photo-05.jpg", "Butler's pantry with glass-front cabinets and mint walls"),
    image("main", "06-photo-06.jpg", "Bedroom with twin beds and floral curtains"),
    image("main", "07-photo-07.jpg", "Pool with yellow lounge chairs and gardens"),
    image("main", "08-photo-08.jpg", "Aerial view of surrounding green fairways and woods"),
  ],
};
