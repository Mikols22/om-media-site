import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2012-frankford-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2012-frankford-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2012-frankford-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2012-frankford-ave-philadelphia",
  title: "2012 Frankford Ave, Philadelphia",
  description:
    "Real estate photography of 2012 Frankford Ave, a modern Fishtown condo with an open kitchen and city views in Philadelphia, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-11",
      source: { system: "hdphotohub", siteId: 1048141 },
    },
  ],

  address: "2012 Frankford Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in July 2023.",
    "The photos show a contemporary building with a geometric façade, an open living and kitchen space with hardwood floors, a bedroom with a green accent wall and a terrace looking out over the street.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Modern condo building with geometric dark façade"),
    image("main", "02-photo-02.jpg", "Open living area with red throw and kitchen island"),
    image("main", "03-photo-03.jpg", "Living room with grey sectional and kitchen beyond"),
    image("main", "04-photo-04.jpg", "Kitchen with dark cabinets and stainless appliances"),
    image("main", "05-photo-05.jpg", "Bathroom with white shower curtain and vanity"),
    image("main", "06-photo-06.jpg", "Bedroom with green accent wall and colourful quilt"),
    image("main", "07-photo-07.jpg", "Terrace view over neighbouring rooftops"),
    image("main", "08-photo-08.jpg", "Street view with shops and the building"),
  ],
};
