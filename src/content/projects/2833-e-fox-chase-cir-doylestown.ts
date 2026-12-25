import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2833-e-fox-chase-cir-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2833-e-fox-chase-cir-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2833-e-fox-chase-cir-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2833-e-fox-chase-cir-doylestown",
  title: "2833 E Fox Chase Cir, Doylestown",
  description:
    "Real estate photography of 2833 E Fox Chase Cir, a colonial with landscaped grounds, a white kitchen and a home gym in Doylestown, PA, listed by Laurie Dau and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-09",
      source: { system: "hdphotohub", siteId: 999427 },
    },
  ],

  address: "2833 E Fox Chase Cir, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Laurie Dau",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown listing in June 2023.",
    "The photos show a colonial framed by mature trees, a paver path through the side garden, an aerial view of the property, a white staircase with wainscoting, a granite kitchen, two vanity baths and a mirrored home gym.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home on a green lawn among trees"),
    image("main", "02-photo-02.jpg", "Paver path along the side garden"),
    image("main", "03-photo-03.jpg", "Aerial view of the home and landscaping"),
    image("main", "04-photo-04.jpg", "Foyer with white staircase and wainscoting"),
    image("main", "05-photo-05.jpg", "Kitchen sink under window with granite counters"),
    image("main", "06-photo-06.jpg", "Bathroom with double vanity and soaking tub"),
    image("main", "07-photo-07.jpg", "Bathroom with dark vanity and glass shower"),
    image("main", "08-photo-08.jpg", "Home gym with wood floor and mirrors"),
  ],
};
