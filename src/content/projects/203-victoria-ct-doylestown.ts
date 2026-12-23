import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/203-victoria-ct-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/203-victoria-ct-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/203-victoria-ct-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "203-victoria-ct-doylestown",
  title: "203 Victoria Ct, Doylestown",
  description:
    "Real estate photography of 203 Victoria Ct, a townhome with a fireplace and rear deck in Doylestown, PA, listed by Kurt Marhefka and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2024",
      date: "2024-01-29",
      source: { system: "hdphotohub", siteId: 1286515 },
    },
  ],

  address: "203 Victoria Ct, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 203 Victoria Ct in February 2024.",
    "The photos show a townhome with a garage, a covered front entry, a living room with a fireplace, a kitchen with wood cabinets and a dining nook, a bath, a laundry room, a lower level and a rear deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome row with a garage and front lawn"),
    image("main", "02-photo-02.jpg", "Covered front entry with a red door"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace and ceiling fan"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and a dining nook"),
    image("main", "05-photo-05.jpg", "Bathroom with a wood vanity"),
    image("main", "06-photo-06.jpg", "Laundry room with washer and dryer"),
    image("main", "07-photo-07.jpg", "Lower level with open storage"),
    image("main", "08-photo-08.jpg", "Rear of the townhomes with decks"),
  ],
};
