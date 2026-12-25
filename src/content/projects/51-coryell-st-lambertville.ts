import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/51-coryell-st-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/51-coryell-st-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/51-coryell-st-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "51-coryell-st-lambertville",
  title: "51 Coryell St, Lambertville",
  description:
    "Real estate photography of 51 Coryell St, a Victorian twin with a bay window, original woodwork and a back deck in Lambertville, NJ, listed by Dana Lansing and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-20",
      source: { system: "hdphotohub", siteId: 1021887 },
    },
  ],

  address: "51 Coryell St, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Lambertville listing in June 2023.",
    "The photos show a Victorian façade with a front porch, dark-stained staircase and arched doorways, hardwood floors, a bath with freestanding tub and a deck overlooking the gardens.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Victorian twin with bay window and front porch"),
    image("main", "02-photo-02.jpg", "Staircase with dark wood banister and hardwood floors"),
    image("main", "03-photo-03.jpg", "Arched doorway beside the staircase"),
    image("main", "04-photo-04.jpg", "Living room with ceiling fan and wainscoting"),
    image("main", "05-photo-05.jpg", "Bathroom with white vanity"),
    image("main", "06-photo-06.jpg", "Bathroom with freestanding tub and tiled shower"),
    image("main", "07-photo-07.jpg", "Bedroom with window and staircase"),
    image("main", "08-photo-08.jpg", "Wooden deck overlooking trees and rooftops"),
  ],
};
