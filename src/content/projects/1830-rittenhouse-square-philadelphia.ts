import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1830-rittenhouse-square-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1830-rittenhouse-square-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1830-rittenhouse-square-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1830-rittenhouse-square-philadelphia",
  title: "1830 Rittenhouse Square, Philadelphia",
  description:
    "Real estate photography of 1830 Rittenhouse Square, a designer residence with a marble kitchen, fireplace and luxurious baths in Philadelphia, PA, listed by Alon Seltzer and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-09",
      source: { system: "hdphotohub", siteId: 789879 },
    },
  ],

  address: "1830 Rittenhouse Square, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Alon Seltzer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1830 Rittenhouse Square in November 2022.",
    "The photos show a grand living room with a chandelier and medallion ceiling, a marble kitchen with brass fixtures, a fireplace sitting room and a navy bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Grand living room with a chandelier and ornate ceiling"),
    image("main", "02-photo-02.jpg", "Marble kitchen with brass fixtures and colourful canisters on open shelves"),
    image("main", "03-photo-03.jpg", "Glass-paned doors with light wood frames"),
    image("main", "04-photo-04.jpg", "Sitting room with a fireplace and geometric rug"),
    image("main", "05-photo-05.jpg", "Marble shower with glass enclosure"),
    image("main", "06-photo-06.jpg", "Kitchen with light wood cabinets and a dining table"),
    image("main", "07-photo-07.jpg", "Marble bathroom with a glass shower and sconces"),
    image("main", "08-photo-08.jpg", "Bedroom with navy walls and a tufted bed"),
  ],
};
