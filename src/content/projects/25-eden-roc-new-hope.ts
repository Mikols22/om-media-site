import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/25-eden-roc-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/25-eden-roc-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/25-eden-roc-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "25-eden-roc-new-hope",
  title: "25 Eden Roc, New Hope",
  description:
    "Real estate photography of 25 Eden Roc, a contemporary home with knotty-pine interiors, raised garden beds and a pergola in New Hope, PA, listed by Beth Danese. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-24",
      source: { system: "hdphotohub", siteId: 550463 },
    },
  ],

  address: "25 eden roc, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 25 Eden Roc in April 2022.",
    "The photos show warm pine-paneled rooms, a kitchen with stainless appliances, a fenced courtyard garden and a pergola among the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Contemporary brown home with a fenced courtyard and raised garden beds"),
    image("main", "02-photo-02.jpg", "Courtyard garden with raised beds and a blooming red tree"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets, dark counters and stainless appliances"),
    image("main", "04-photo-04.jpg", "Open room with knotty-pine walls and ceiling and wood floors"),
    image("main", "05-photo-05.jpg", "Pine-paneled room with closets and large windows"),
    image("main", "06-photo-06.jpg", "Laundry closet with washer and dryer in a pine-paneled room"),
    image("main", "07-photo-07.jpg", "Wooden pergola and deck in a green, wooded yard"),
    image("main", "08-photo-08.jpg", "Rear of the home with lush trees and lawn"),
  ],
};
