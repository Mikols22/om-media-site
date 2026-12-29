import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/770-newlins-rd-e-easton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/770-newlins-rd-e-easton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/770-newlins-rd-e-easton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "770-newlins-rd-e-easton",
  title: "770 Newlins Rd E, Easton",
  description:
    "Real estate photography of 770 Newlins Rd E, a spacious home with a two-story foyer, white kitchen with a black granite island and golf course views in Easton, PA, listed by Devon LeCompte. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-04",
      source: { system: "hdphotohub", siteId: 508398 },
    },
  ],

  address: "770 Newlins Rd E, Easton, PA",
  locality: "Easton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 770 Newlins Rd E in April 2022.",
    "The photos show a sunny home office, a white kitchen with double wall ovens, a dramatic staircase overlooking a stone fireplace, a vaulted bath and a patio facing open fairways.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home office with a desk and large windows to the yard"),
    image("main", "02-photo-02.jpg", "White kitchen with double wall ovens, pendant lights and a black granite island"),
    image("main", "03-photo-03.jpg", "Two-story living room with a stone fireplace and curved staircase"),
    image("main", "04-photo-04.jpg", "Bedroom with turquoise walls seen through a gold-framed mirror"),
    image("main", "05-photo-05.jpg", "Vaulted bathroom with a skylight, round mirrors and long wood vanity"),
    image("main", "06-photo-06.jpg", "Breakfast room with an arched window and wood dining set"),
    image("main", "07-photo-07.jpg", "Patio with a striped umbrella overlooking the backyard"),
    image("main", "08-photo-08.jpg", "Golf course fairway and sand trap behind the property"),
  ],
};
