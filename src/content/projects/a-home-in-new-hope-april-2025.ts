import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-april-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-april-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-april-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-april-2025",
  title: "A Mid-Century Hillside Home — New Hope",
  description:
    "Real estate photography of a mid-century hillside home with a brick fireplace, a cherry kitchen and wraparound windows in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-17",
      source: { system: "hdphotohub", siteId: 2134106 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope home in April 2025.",
    "The photos show the multi-level façade with balconies, a cherry-wood kitchen with stainless appliances, a living room with a floor-to-ceiling brick fireplace, a bright bedroom and a landscaped yard and garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Mid-century home with balconies set on a green hillside"),
    image("main", "02-photo-02.jpg", "Kitchen with cherry cabinets, dark counters and stainless appliances"),
    image("main", "03-photo-03.jpg", "Living room with a floor-to-ceiling brick fireplace"),
    image("main", "04-photo-04.jpg", "Walk-in closet beside a bright bedroom"),
    image("main", "05-photo-05.jpg", "Lower-level laundry with washer and dryer"),
    image("main", "06-photo-06.jpg", "Bedroom with floral bedding and a garden door"),
    image("main", "07-photo-07.jpg", "Garage and paved driveway beside the home"),
    image("main", "08-photo-08.jpg", "Front of the home with stone walls and a garden"),
  ],
};
