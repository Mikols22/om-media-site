import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/11-shull-farm-rd-erwinna";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/11-shull-farm-rd-erwinna/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/11-shull-farm-rd-erwinna.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "11-shull-farm-rd-erwinna",
  title: "11 Shull Farm Rd, Erwinna",
  description:
    "Aerial real estate photography of 11 Shull Farm Rd, a sweeping parcel of rolling meadows and woodland in Erwinna, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-16",
      source: { system: "hdphotohub", siteId: 1131418 },
    },
  ],

  address: "11 Shull Farm Rd, Erwinna, PA",
  locality: "Erwinna, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 11 Shull Farm Rd from the air in September 2023.",
    "The photos show broad green meadows, a winding drive and woodland turning to early autumn colour, with the Bucks County countryside stretching to the horizon.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of rolling meadows and woods stretching to the horizon"),
    image("main", "02-photo-02.jpg", "Aerial view of a green meadow with a winding drive"),
    image("main", "03-photo-03.jpg", "Aerial view of a curving drive through fields"),
    image("main", "04-photo-04.jpg", "Wide aerial view of the land and distant hills"),
    image("main", "05-photo-05.jpg", "Aerial view of open fields bordered by woodland"),
    image("main", "06-photo-06.jpg", "Aerial view of meadows and early autumn trees"),
    image("main", "07-photo-07.jpg", "Aerial view of the property's fields and tree lines"),
    image("main", "08-photo-08.jpg", "Aerial panorama of the countryside around the land"),
  ],
};
