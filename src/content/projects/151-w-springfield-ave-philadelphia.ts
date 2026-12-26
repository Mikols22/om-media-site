import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/151-w-springfield-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/151-w-springfield-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/151-w-springfield-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "151-w-springfield-ave-philadelphia",
  title: "151 W Springfield Ave, Philadelphia",
  description:
    "Real estate photography of 151 W Springfield Ave, a stone-and-shingle home with a courtyard garden in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-10",
      source: { system: "hdphotohub", siteId: 918914 },
    },
  ],

  address: "151 W Springfield Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 151 W Springfield Ave in April 2023.",
    "The listing shows a classic facade with a sunroom, a garden urn framed by a lattice gate, a long white kitchen with walnut cabinetry and bright bedrooms with hardwood floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey home with a glassed sunroom and front walk in Philadelphia"),
    image("main", "02-photo-02.jpg", "Garden urn seen through a white lattice gate"),
    image("main", "03-photo-03.jpg", "Bedroom with white bedding and a dresser"),
    image("main", "04-photo-04.jpg", "Living room with diamond-pane windows, a TV and white armchair"),
    image("main", "05-photo-05.jpg", "Long kitchen with white counters and walnut cabinetry"),
    image("main", "06-photo-06.jpg", "Entry with French doors and a bench"),
    image("main", "07-photo-07.jpg", "Bedroom with patterned wallpaper and hardwood floors"),
    image("main", "08-photo-08.jpg", "White bathroom with a tub and shower"),
  ],
};
