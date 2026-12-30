import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1927-hoffman-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1927-hoffman-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1927-hoffman-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1927-hoffman-st-philadelphia",
  title: "1927 Hoffman St, Philadelphia",
  description:
    "Real estate photography of 1927 Hoffman St, a renovated rowhome with an open kitchen and a finished basement gym in Philadelphia, PA, listed by Jay Spaziano and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-15",
      source: { system: "hdphotohub", siteId: 439634 },
    },
  ],

  address: "1927 Hoffman St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1927 Hoffman St for Jay Spaziano in December 2021. The listing shows a renovated rowhome with an open living and kitchen floor, a kitchen with stainless appliances and a quartz island, a finished basement and a private rear patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Rowhomes along Hoffman St"),
    image("main", "02-photo-02.jpg", "Living room with hardwood floors, a staircase and a Christmas tree"),
    image("main", "03-photo-03.jpg", "Open living room and kitchen island with stools"),
    image("main", "04-photo-04.jpg", "Kitchen with dark cabinets, stainless appliances and a quartz island"),
    image("main", "05-photo-05.jpg", "Finished basement with exercise equipment"),
    image("main", "06-photo-06.jpg", "Room with a leather sofa and a desk"),
    image("main", "07-photo-07.jpg", "Bathroom with a dark vanity and a toilet"),
    image("main", "08-photo-08.jpg", "Rear patio with a privacy fence"),
  ],
};
