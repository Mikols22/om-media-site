import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1943-kater-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1943-kater-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1943-kater-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1943-kater-st-philadelphia",
  title: "1943 Kater St, Philadelphia",
  description:
    "Real estate photography of 1943 Kater St, a brick rowhome with a bright kitchen and home office in Philadelphia, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-08",
      source: { system: "hdphotohub", siteId: 1346484 },
    },
  ],

  address: "1943 Kater St, Philadelphia, PA",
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
    "OM Media photographed 1943 Kater St in March 2024.",
    "The photos show a brick rowhome on a city block, a living room with a cream sectional, a kitchen with stainless appliances and a breakfast bar, a calm bedroom, a navy home office and in-unit laundry.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhome on a city street"),
    image("main", "02-photo-02.jpg", "Front entry of the brick home"),
    image("main", "03-photo-03.jpg", "Living room with a cream sectional and wood floors"),
    image("main", "04-photo-04.jpg", "Kitchen with cream cabinets and a stainless range"),
    image("main", "05-photo-05.jpg", "Kitchen with a breakfast bar and pendant lights"),
    image("main", "06-photo-06.jpg", "Bedroom with a quilt and white closet doors"),
    image("main", "07-photo-07.jpg", "Home office with navy walls and a wood desk"),
    image("main", "08-photo-08.jpg", "Stacked washer and dryer"),
  ],
};
