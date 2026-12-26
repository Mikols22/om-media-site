import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/321-fieldstone-dr-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/321-fieldstone-dr-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/321-fieldstone-dr-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "321-fieldstone-dr-new-hope",
  title: "321 Fieldstone Dr, New Hope",
  description:
    "Real estate photography of 321 Fieldstone Dr, a brick-front townhome in New Hope, PA, listed by Stefan Dahlmark and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-10",
      source: { system: "hdphotohub", siteId: 858670 },
    },
  ],

  address: "321 Fieldstone Dr, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 321 Fieldstone Dr in February 2023.",
    "The listing shows a brick-front townhome with a garage, a living room with a fireplace and tall windows, a white kitchen with granite counters, a finished lower level and a bright tiled bath.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front townhome with a garage in New Hope"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace, tall windows and a grey sofa"),
    image("main", "03-photo-03.jpg", "Dining area with a round mirror and sliding door"),
    image("main", "04-photo-04.jpg", "White kitchen with granite counters and stainless appliances"),
    image("main", "05-photo-05.jpg", "Finished lower level with sofas and wall art"),
    image("main", "06-photo-06.jpg", "Bedroom with blue curtains and a desk"),
    image("main", "07-photo-07.jpg", "Primary bedroom with a TV and ceiling fan"),
    image("main", "08-photo-08.jpg", "Bathroom with white subway tile and a soaking tub"),
  ],
};
