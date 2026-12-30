import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6-candlewyck-ct-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6-candlewyck-ct-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6-candlewyck-ct-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6-candlewyck-ct-new-hope",
  title: "6 Candlewyck Ct, New Hope",
  description:
    "Real estate photography of 6 Candlewyck Ct, a hilltop home with a two-story great room and a wraparound deck in New Hope, PA, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-25",
      source: { system: "hdphotohub", siteId: 402795 },
    },
  ],

  address: "6 Candlewyck Ct, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6 Candlewyck Ct for Caryn Black in October 2021. The listing shows a sunlit dining room with skylights, a vaulted primary bedroom, a two-story great room with a fireplace and a deck overlooking rolling hills, captured at sunset from the air.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Dining room with a chandelier and a wall of windows"),
    image("main", "02-photo-02.jpg", "Vaulted primary bedroom with skylights and a four-poster bed"),
    image("main", "03-photo-03.jpg", "Family room with leather seating and a ceiling fan"),
    image("main", "04-photo-04.jpg", "Two-story great room with a fireplace and balcony"),
    image("main", "05-photo-05.jpg", "Deck with an umbrella table and autumn views"),
    image("main", "06-photo-06.jpg", "Rear of the home with a deck and lawn"),
    image("main", "07-photo-07.jpg", "Aerial view of the home and circular drive at sunset"),
    image("main", "08-photo-08.jpg", "Aerial view of the home among trees under a pink sky"),
  ],
};
