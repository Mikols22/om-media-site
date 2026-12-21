import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/388-w-oakland-ave-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/388-w-oakland-ave-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/388-w-oakland-ave-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "388-w-oakland-ave-doylestown",
  title: "388 W Oakland Ave, Doylestown",
  description:
    "Real estate photography of 388 W Oakland Ave, a classic colonial with a renovated white-and-teal kitchen, a patterned-tile sunroom and a garden shed in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-18",
      source: { system: "hdphotohub", siteId: 2129557 },
    },
    {
      id: "s1106809",
      label: "August 2023",
      date: "2023-08-30",
      source: { system: "hdphotohub", siteId: 1106809 },
    },
  ],

  address: "388 W Oakland Ave, Doylestown, PA",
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
    "OM Media photographed 388 W Oakland Ave in Doylestown in August 2023 and again in April 2025.",
    "The photos show the colonial with its brick walk and teal door, a white kitchen with teal tile and a teal-painted island, a sunroom with black-framed doors and patterned floor tile, and the landscaped yard and garden shed.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial with a teal front door and brick walkway"),
    image("main", "02-photo-02.jpg", "Teal front door opening to a white kitchen with a teal island"),
    image("main", "03-photo-03.jpg", "White kitchen with teal tile backsplash and stainless ovens"),
    image("main", "04-photo-04.jpg", "Sunroom with black-framed windows and patterned black-and-white floor tile"),
    image("main", "05-photo-05.jpg", "Bright room with light wood floors and white walls"),
    image("main", "06-photo-06.jpg", "Rear of the colonial with a garden path"),
    image("main", "07-photo-07.jpg", "Aerial view of the home and neighbouring yards"),
    image("main", "08-photo-08.jpg", "Rear of the home with a balcony and black-framed glass doors"),
    image("s1106809", "01-photo-01.jpg", "Colonial with blooming shrubs along the front"),
    image("s1106809", "02-photo-02.jpg", "Garden shed with French doors and the house beyond"),
    image("s1106809", "03-photo-03.jpg", "Living room with leather sofas and a ceiling fan"),
    image("s1106809", "04-photo-04.jpg", "Dining room with a window and chandelier"),
    image("s1106809", "05-photo-05.jpg", "Bathroom with a wood vanity and round mirror"),
    image("s1106809", "06-photo-06.jpg", "Living room with leather seating and stairs"),
    image("s1106809", "07-photo-07.jpg", "Window with a sculpture and desk lamp"),
    image("s1106809", "08-photo-08.jpg", "Carpeted staircase with artwork and a leather sofa"),
  ],
};
