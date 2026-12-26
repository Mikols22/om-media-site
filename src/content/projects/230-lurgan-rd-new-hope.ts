import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/230-lurgan-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/230-lurgan-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/230-lurgan-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "230-lurgan-rd-new-hope",
  title: "230 Lurgan Rd, New Hope",
  description:
    "Real estate photography of 230 Lurgan Rd, a stone home on landscaped acreage in New Hope, PA, listed by Linda Danese and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-13",
      source: { system: "hdphotohub", siteId: 919671 },
    },
  ],

  address: "230 Lurgan Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Linda Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 230 Lurgan Rd in April 2023.",
    "The listing shows aerial views of rolling countryside, a stone facade, an open kitchen and family room, a walk-in closet, a home gym and a broad green lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the property among rolling hills in New Hope"),
    image("main", "02-photo-02.jpg", "Stone home with a curving driveway and lawn"),
    image("main", "03-photo-03.jpg", "Open kitchen and family room with wood cabinets"),
    image("main", "04-photo-04.jpg", "Hallway with a patterned runner leading to the kitchen"),
    image("main", "05-photo-05.jpg", "Bedroom with a sloped ceiling and armchairs"),
    image("main", "06-photo-06.jpg", "Walk-in closet with built-in shelving"),
    image("main", "07-photo-07.jpg", "Home gym with weights and a mirror wall"),
    image("main", "08-photo-08.jpg", "Broad green lawn behind the stone home"),
  ],
};
