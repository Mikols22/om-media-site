import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-february-2021-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-february-2021-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-february-2021-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-february-2021-2",
  title: "A Crisp Modern Home with a Butcher-Block Kitchen — Philadelphia",
  description:
    "Photography of a crisp white modern home with a butcher-block kitchen island, subway tile and bright bedrooms in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-04",
      source: { system: "hdphotohub", siteId: 204834 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia home in February 2021.",
    "The photos show its white modern exterior, a kitchen with a wood island under woven pendants, white subway tile and light hardwood floors throughout.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White modern home with a fenced front yard"),
    image("main", "02-photo-02.jpg", "Kitchen with a butcher-block island and woven pendant lights"),
    image("main", "03-photo-03.jpg", "White kitchen cabinets with subway tile backsplash"),
    image("main", "04-photo-04.jpg", "Lounge chair by sliding glass doors to a patio"),
    image("main", "05-photo-05.jpg", "Bedroom with light hardwood floors and a small table"),
    image("main", "06-photo-06.jpg", "Bedroom with built-in closet storage"),
    image("main", "07-photo-07.jpg", "Bedroom with a desk area and large window"),
    image("main", "08-photo-08.jpg", "Bathroom with white subway tile and a tub"),
  ],
};
