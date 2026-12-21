import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2983-durham-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2983-durham-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2983-durham-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2983-durham-rd-doylestown",
  title: "2983 Durham Rd, Doylestown",
  description:
    "Real estate photography of 2983 Durham Rd, a blue Cape Cod home with a remodelled kitchen and a wooded lot in Doylestown, PA, listed by Stacy Hilman and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2025",
      date: "2025-03-06",
      source: { system: "hdphotohub", siteId: 2006621 },
    },
  ],

  address: "2983 Durham Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stacy Hilman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2983 Durham Rd in Doylestown in March 2025.",
    "The photos show the blue Cape Cod and garage, a kitchen with a stainless hood and wood cabinets, a tiled shower, a light blue bedroom and aerial views of the wooded lot.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Blue Cape Cod home with a detached garage"),
    image("main", "02-photo-02.jpg", "Kitchen with a stainless hood, wood cabinets and a window over the sink"),
    image("main", "03-photo-03.jpg", "Grey tiled walk-in shower"),
    image("main", "04-photo-04.jpg", "Lower level with storage and a workout area"),
    image("main", "05-photo-05.jpg", "Light blue bedroom with a gaming chair and sofa"),
    image("main", "06-photo-06.jpg", "Shower with a white curtain"),
    image("main", "07-photo-07.jpg", "Aerial view of the home and surrounding trees"),
    image("main", "08-photo-08.jpg", "Wooded lot with the home in the distance"),
  ],
};
