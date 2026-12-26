import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/284-deerfield-ct-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/284-deerfield-ct-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/284-deerfield-ct-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "284-deerfield-ct-new-hope",
  title: "284 Deerfield Ct, New Hope",
  description:
    "Real estate photography of 284 Deerfield Ct, a townhome with a lofted living room in New Hope, PA, listed by Stefan Dahlmark and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-07",
      source: { system: "hdphotohub", siteId: 923142 },
    },
  ],

  address: "284 Deerfield Ct, New Hope, PA",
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
    "OM Media photographed 284 Deerfield Ct in April 2023.",
    "The listing shows a stone-accented townhome with a garage, a white kitchen, a dramatic two-storey living room with a loft and a light, airy primary bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome with stone accents and an attached garage in New Hope"),
    image("main", "02-photo-02.jpg", "White kitchen with stainless-steel appliances and wood floors"),
    image("main", "03-photo-03.jpg", "Open room with wood floors and white walls"),
    image("main", "04-photo-04.jpg", "Upper hall with black stair railings and a pendant light"),
    image("main", "05-photo-05.jpg", "Bathroom with a marble-look double vanity"),
    image("main", "06-photo-06.jpg", "Unfinished lower level with a utility area"),
    image("main", "07-photo-07.jpg", "Two-storey living room with a loft and tall windows"),
    image("main", "08-photo-08.jpg", "Primary bedroom with white bedding and a ceiling fan"),
  ],
};
