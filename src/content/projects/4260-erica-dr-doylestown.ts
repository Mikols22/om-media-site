import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4260-erica-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4260-erica-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4260-erica-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4260-erica-dr-doylestown",
  title: "4260 Erica Dr, Doylestown",
  description:
    "Real estate photography of 4260 Erica Dr, a large home with a two-storey great room, loft overlook and three-car garage in Doylestown, PA, listed by Jay Spaziano. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-20",
      source: { system: "hdphotohub", siteId: 210468 },
    },
  ],

  address: "4260 Erica Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4260 Erica Dr for Jay Spaziano in February 2021.",
    "The photos show a soaring great room with an upper loft, cosy bedrooms and a sunlit sitting room filled with plants.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Large home on a snowy lot with a long driveway"),
    image("main", "02-photo-02.jpg", "Two-storey great room with a loft overlook and leather sectional"),
    image("main", "03-photo-03.jpg", "Bathroom with a stone-framed mirror and wainscoting"),
    image("main", "04-photo-04.jpg", "Bedroom with a pink bedspread and rocking chair"),
    image("main", "05-photo-05.jpg", "Bedroom with framed art and an upholstered bench"),
    image("main", "06-photo-06.jpg", "Bathroom with a glass shower and shelving"),
    image("main", "07-photo-07.jpg", "Three-car garage and paved driveway"),
    image("main", "08-photo-08.jpg", "Sitting room with plants, a wood coffee table and rocking chair"),
  ],
};
