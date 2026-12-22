import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/91-lilac-rd-malvern";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/91-lilac-rd-malvern/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/91-lilac-rd-malvern.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "91-lilac-rd-malvern",
  title: "91 Lilac Rd, Malvern",
  description:
    "Real estate photography of 91 Lilac Rd, a home with a white marble-look kitchen and a community pool in Malvern, PA, listed by Mark Hildebrand and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-11",
      source: { system: "hdphotohub", siteId: 1720652 },
    },
  ],

  address: "91 Lilac Rd, Malvern, PA",
  locality: "Malvern, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mark Hildebrand",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 91 Lilac Rd in September 2024.",
    "The photos show a home with a landscaped front, a living room with an arched window, a white kitchen with a large island, a cheerful nursery, a double-vanity bath and a sparkling community pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with a landscaped front yard under a blue sky"),
    image("main", "02-photo-02.jpg", "Living room with an arched window and comfortable seating"),
    image("main", "03-photo-03.jpg", "White kitchen with a large island and wall ovens"),
    image("main", "04-photo-04.jpg", "Powder room with a pedestal sink and oval mirror"),
    image("main", "05-photo-05.jpg", "Unfinished basement with storage and play space"),
    image("main", "06-photo-06.jpg", "Nursery with a white crib and armchair"),
    image("main", "07-photo-07.jpg", "Bathroom with a double vanity and soaking tub"),
    image("main", "08-photo-08.jpg", "Outdoor swimming pool with lounge chairs"),
  ],
};
