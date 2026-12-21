import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/805-hoopes-ln-media";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/805-hoopes-ln-media/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/805-hoopes-ln-media.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "805-hoopes-ln-media",
  title: "805 Hoopes Ln, Media",
  description:
    "Real estate photography of 805 Hoopes Ln, a modern townhome with a white kitchen, a wooded-view deck and a community pool in Media, PA, listed by Jason Katz and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-28",
      source: { system: "hdphotohub", siteId: 2164407 },
    },
  ],

  address: "805 Hoopes Ln, Media, PA",
  locality: "Media, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Katz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 805 Hoopes Ln in Media in April 2025.",
    "The photos show the townhome's façade, a bright dining area, a white kitchen with an island and farmhouse sink, a deck with wooded views, a double-vanity bath, a home office and the community pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Modern townhomes with garages and a lamppost"),
    image("main", "02-photo-02.jpg", "Dining area with a white table and chandelier"),
    image("main", "03-photo-03.jpg", "White kitchen with an island, stools and stainless appliances"),
    image("main", "04-photo-04.jpg", "Farmhouse sink with a modern faucet on a white island"),
    image("main", "05-photo-05.jpg", "Deck with outdoor seating overlooking wooded hills"),
    image("main", "06-photo-06.jpg", "Bathroom with a white double vanity and large mirror"),
    image("main", "07-photo-07.jpg", "Home office with a wood desk and white walls"),
    image("main", "08-photo-08.jpg", "Community swimming pool with townhomes beyond"),
  ],
};
