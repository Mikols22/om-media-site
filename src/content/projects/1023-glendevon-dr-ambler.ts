import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1023-glendevon-dr-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1023-glendevon-dr-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1023-glendevon-dr-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1023-glendevon-dr-ambler",
  title: "1023 Glendevon Dr, Ambler",
  description:
    "Real estate photography of 1023 Glendevon Dr, a colonial home with a hot tub in Ambler, PA, listed by Kurt Marhefka and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-21",
      source: { system: "hdphotohub", siteId: 884173 },
    },
  ],

  address: "1023 Glendevon Dr, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1023 Glendevon Dr in March 2023.",
    "The listing shows a colonial facade, an open family room with a stone fireplace, a kitchen with a mosaic backsplash, a bath with a jetted tub and a deck with a hot tub.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a front lawn in Ambler"),
    image("main", "02-photo-02.jpg", "Family room with a stone fireplace and open kitchen"),
    image("main", "03-photo-03.jpg", "Foyer with a staircase and glass shelves"),
    image("main", "04-photo-04.jpg", "Kitchen with a mosaic backsplash and gas cooktop"),
    image("main", "05-photo-05.jpg", "Laundry room with white cabinets and appliances"),
    image("main", "06-photo-06.jpg", "Bathroom with a wood vanity and jetted tub"),
    image("main", "07-photo-07.jpg", "Room with built-in white shelving and a desk"),
    image("main", "08-photo-08.jpg", "Hot tub on a deck beside the lawn"),
  ],
};
