import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2101-chestnut-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2101-chestnut-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2101-chestnut-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2101-chestnut-st-philadelphia",
  title: "2101 Chestnut St, Philadelphia",
  description:
    "An apartment building on Chestnut Street in Center City — a renovated lobby, residents' lounge, fitness centre and updated apartments.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-11",
      source: { system: "hdphotohub", siteId: 1083557 },
    },
    {
      id: "s708265",
      date: "2022-08-26",
      source: { system: "hdphotohub", siteId: 708265 },
    },
  ],

  address: "2101 Chestnut St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Rachel Crowl-McGrath",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A leasing shoot for a large Center City rental building: the street front and entrance, the refreshed lobby and residents' spaces, and the apartments themselves, with views over the rooftops toward the skyline.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2101 Chestnut St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "2101 Chestnut St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "2101 Chestnut St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "2101 Chestnut St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "2101 Chestnut St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "2101 Chestnut St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "2101 Chestnut St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "2101 Chestnut St, Philadelphia — photo 8"),
    image("s708265", "01-building.jpg", "The building at 21st and Chestnut"),
    image("s708265", "02-entrance.jpg", "The entrance"),
    image("s708265", "03-lobby.jpg", "The lobby"),
    image("s708265", "04-lounge.jpg", "The residents' lounge"),
    image("s708265", "05-fitness.jpg", "The fitness centre"),
    image("s708265", "06-apartment.jpg", "An apartment living area"),
    image("s708265", "07-bedroom.jpg", "An apartment bedroom"),
    image("s708265", "08-kitchen.jpg", "An apartment kitchen"),
    image("s708265", "09-view.jpg", "The view up Chestnut Street"),
    image("s708265", "10-street.jpg", "The café at street level"),
  ],
};
