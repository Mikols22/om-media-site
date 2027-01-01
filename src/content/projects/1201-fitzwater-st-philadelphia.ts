import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1201-fitzwater-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1201-fitzwater-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1201-fitzwater-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1201-fitzwater-st-philadelphia",
  title: "1201 Fitzwater St, Philadelphia",
  description:
    "Real estate photography of 1201 Fitzwater St, a condo with a window seat, espresso kitchen and parking in Philadelphia, PA, listed by Melanie Stecura.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-30",
      source: { system: "hdphotohub", siteId: 255792 },
    },
  ],

  address: "1201 Fitzwater St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melanie Stecura",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1201 Fitzwater St in Philadelphia in April 2021.",
    "A window seat overlooking the trees, a kitchen with espresso cabinets and stainless appliances, warm hardwood floors and off-street parking stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Window seat overlooking leafy trees"),
    image("main", "02-photo-02.jpg", "Bedroom with white closet doors and a vanity beyond"),
    image("main", "03-photo-03.jpg", "Kitchen with espresso cabinets and stainless range"),
    image("main", "04-photo-04.jpg", "Brick building with off-street parking"),
    image("main", "05-photo-05.jpg", "Hallway with blue wainscoting and hardwood floors"),
    image("main", "06-photo-06.jpg", "Kitchen with a stainless refrigerator and breakfast bar"),
    image("main", "07-photo-07.jpg", "Kitchen detail with wall oven and counter"),
    image("main", "08-photo-08.jpg", "Bedroom with colourful art and a ceiling fan"),
  ],
};
