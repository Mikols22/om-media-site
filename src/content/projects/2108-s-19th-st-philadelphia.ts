import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2108-s-19th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2108-s-19th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2108-s-19th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2108-s-19th-st-philadelphia",
  title: "2108 S 19th St, Philadelphia",
  description:
    "Real estate photography of 2108 S 19th St, a brick rowhome with a front porch in Philadelphia, PA, listed by Allen Kravitz and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-06",
      source: { system: "hdphotohub", siteId: 851484 },
    },
  ],

  address: "2108 S 19th St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Allen Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2108 S 19th St in February 2023.",
    "The listing shows a porch-front rowhome, a bright open living room with a staircase, an updated kitchen, a bathroom with an exposed brick wall and a full basement.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhomes with front porches on South 19th Street in Philadelphia"),
    image("main", "02-photo-02.jpg", "Rowhome porch and front steps"),
    image("main", "03-photo-03.jpg", "Living room with hardwood floors and an open staircase"),
    image("main", "04-photo-04.jpg", "Kitchen with white cabinets and grey floors"),
    image("main", "05-photo-05.jpg", "Upstairs hallway with a wood railing"),
    image("main", "06-photo-06.jpg", "Bathroom with an exposed brick wall"),
    image("main", "07-photo-07.jpg", "Basement with a wood staircase and storage"),
    image("main", "08-photo-08.jpg", "Rear yard with a concrete patio and fence"),
  ],
};
