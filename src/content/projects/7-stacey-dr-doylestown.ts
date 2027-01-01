import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-stacey-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-stacey-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-stacey-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7-stacey-dr-doylestown",
  title: "7 Stacey Dr, Doylestown",
  description:
    "Real estate photography of 7 Stacey Dr, a two-story home with a bright eat-in kitchen and a backyard deck in Doylestown, PA, listed by Clinton Polchan.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-05",
      source: { system: "hdphotohub", siteId: 285022 },
    },
  ],

  address: "7 Stacey Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 7 Stacey Dr in Doylestown in June 2021.",
    "A sunny front lawn, an eat-in kitchen with a breakfast bar, colourful bedrooms and a deck shaded by a red umbrella stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story home with a front porch behind a green lawn"),
    image("main", "02-photo-02.jpg", "Eat-in kitchen with a breakfast bar and glass door to the yard"),
    image("main", "03-photo-03.jpg", "Bedroom with blue walls and colourful artwork"),
    image("main", "04-photo-04.jpg", "Bedroom with a leather armchair and long curtains"),
    image("main", "05-photo-05.jpg", "Kitchen with wood cabinets, white appliances and a window over the sink"),
    image("main", "06-photo-06.jpg", "Deck with a glass table and red patio umbrella"),
    image("main", "07-photo-07.jpg", "Bedroom with a window seat and navy bedding"),
    image("main", "08-photo-08.jpg", "Bathroom vanity beside a white closet door"),
  ],
};
