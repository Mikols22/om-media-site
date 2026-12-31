import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/28-w-bridge-st-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/28-w-bridge-st-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/28-w-bridge-st-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "28-w-bridge-st-new-hope",
  title: "28 W Bridge St, New Hope",
  description:
    "Real estate photography of 28 W Bridge St, a mixed-use building with an outdoor dining patio and Delaware River views in the heart of New Hope, PA, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-12",
      source: { system: "hdphotohub", siteId: 340525 },
    },
    {
      id: "s307606",
      label: "June 2021",
      date: "2021-06-29",
      source: { system: "hdphotohub", siteId: 307606 },
    },
  ],

  address: "28 W Bridge St, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this New Hope listing in June and August 2021. The photos show the white building with its balconies and garden patio, aerial views over town, and the New Hope–Lambertville bridge across the Delaware River.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White building with balconies and an awning on W Bridge St"),
    image("main", "02-photo-02.jpg", "Aerial view of the Delaware River and bridge with wooded hills"),
    image("main", "03-photo-03.jpg", "Aerial view of the building and its outdoor dining patio"),
    image("main", "04-photo-04.jpg", "Aerial view over New Hope rooftops toward the river"),
    image("main", "05-photo-05.jpg", "Storefront with large windows and planters along the sidewalk"),
    image("main", "06-photo-06.jpg", "Brick patio with a red wooden bench and railings"),
    image("main", "07-photo-07.jpg", "Outdoor dining patio with umbrellas and a white staircase"),
    image("main", "08-photo-08.jpg", "Exterior staircase and balconies on the side of the building"),
    image("s307606", "01-photo-01.jpg", "Delaware River and bridge from above on a sunny day"),
    image("s307606", "02-photo-02.jpg", "Aerial view of the bridge spanning the river into town"),
    image("s307606", "03-photo-03.jpg", "Aerial view of the building and surrounding streets"),
    image("s307606", "04-photo-04.jpg", "Balcony and black awning on the white facade"),
    image("s307606", "05-photo-05.jpg", "Aerial view of the patio and building from above"),
    image("s307606", "06-photo-06.jpg", "Building exterior beside the parking area"),
    image("s307606", "07-photo-07.jpg", "Garden patio with umbrellas and planters"),
    image("s307606", "08-photo-08.jpg", "Patio and exterior staircase in afternoon sun"),
  ],
};
