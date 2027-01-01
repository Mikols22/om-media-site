import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/102-brierley-ct-downingtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/102-brierley-ct-downingtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/102-brierley-ct-downingtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "102-brierley-ct-downingtown",
  title: "102 Brierley Ct, Downingtown",
  description:
    "Real estate photography of 102 Brierley Ct, a wooded-lot home with a deck, cherry kitchen and stone-wall interior accents in Downingtown, PA, listed by Mark Hildebrand.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-06",
      source: { system: "hdphotohub", siteId: 258873 },
    },
  ],

  address: "102 Brierley Ct, Downingtown, PA",
  locality: "Downingtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mark Hildebrand",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 102 Brierley Ct in Downingtown in May 2021.",
    "An aerial of the tree-filled lot, a wide red deck over the yard, a cherry kitchen with stainless appliances and an interior stone wall stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Overhead aerial of the home among trees"),
    image("main", "02-photo-02.jpg", "Front of the home surrounded by spring greenery"),
    image("main", "03-photo-03.jpg", "Home set among mature trees and shrubs"),
    image("main", "04-photo-04.jpg", "Large red-stained deck overlooking the wooded yard"),
    image("main", "05-photo-05.jpg", "Powder room with floral wallpaper and an octagonal mirror"),
    image("main", "06-photo-06.jpg", "Kitchen with cherry cabinets and stainless appliances"),
    image("main", "07-photo-07.jpg", "Bathroom with a glass shower and tile floor"),
    image("main", "08-photo-08.jpg", "Entry with a staircase, stone wall and rocking chair"),
  ],
};
