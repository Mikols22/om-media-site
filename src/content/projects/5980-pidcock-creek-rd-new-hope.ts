import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5980-pidcock-creek-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5980-pidcock-creek-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5980-pidcock-creek-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5980-pidcock-creek-rd-new-hope",
  title: "5980 Pidcock Creek Rd, New Hope",
  description:
    "Real estate photography of 5980 Pidcock Creek Rd, a stone-and-stucco estate with a curved staircase, outdoor pavilion and countryside views in New Hope, PA, listed by Gina Spaziano.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-21",
      source: { system: "hdphotohub", siteId: 268079 },
    },
  ],

  address: "5980 Pidcock Creek Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 5980 Pidcock Creek Rd in New Hope in May 2021.",
    "A turreted stone facade, a sunroom wrapped in windows, a sweeping curved staircase, a timber outdoor pavilion and aerial views over rolling hills stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-and-stucco estate with a turret and landscaped front"),
    image("main", "02-photo-02.jpg", "Sunroom wrapped in windows with rattan seating"),
    image("main", "03-photo-03.jpg", "Kitchen with light wood cabinets and a large island"),
    image("main", "04-photo-04.jpg", "Bedroom with a four-poster bed and arched window"),
    image("main", "05-photo-05.jpg", "Curved white staircase with an arched window"),
    image("main", "06-photo-06.jpg", "Timber outdoor pavilion with a vaulted wood ceiling"),
    image("main", "07-photo-07.jpg", "Aerial of the estate among wooded hills"),
    image("main", "08-photo-08.jpg", "Aerial over rolling green countryside"),
  ],
};
