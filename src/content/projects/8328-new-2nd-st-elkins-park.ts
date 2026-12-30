import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8328-new-2nd-st-elkins-park";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8328-new-2nd-st-elkins-park/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8328-new-2nd-st-elkins-park.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8328-new-2nd-st-elkins-park",
  title: "8328 New 2nd St, Elkins Park",
  description:
    "Real estate photography of 8328 New 2nd St, a brick colonial with a fireplace and autumn-lit grounds in Elkins Park, PA, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-17",
      source: { system: "hdphotohub", siteId: 418590 },
    },
  ],

  address: "8328 New 2nd St, Elkins Park, PA",
  locality: "Elkins Park, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 8328 New 2nd St for Caryn Black in November 2021. The listing shows a red-brick colonial among mature autumn trees, rooms with hardwood floors and a fireplace framed by blue-and-white decorative tile.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial behind a lawn and mature autumn trees"),
    image("main", "02-photo-02.jpg", "Room with hardwood floors and two windows"),
    image("main", "03-photo-03.jpg", "Fireplace with a glowing fire and blue-and-white tile border"),
    image("main", "04-photo-04.jpg", "Brick colonial and driveway under a blue sky"),
    image("main", "05-photo-05.jpg", "Kitchen with maple cabinets and a stainless refrigerator"),
    image("main", "06-photo-06.jpg", "Aerial view of the brick home and yard in autumn"),
    image("main", "07-photo-07.jpg", "Overhead aerial view of the neighbourhood and autumn trees"),
    image("main", "08-photo-08.jpg", "Front of the brick colonial with a large tree"),
  ],
};
