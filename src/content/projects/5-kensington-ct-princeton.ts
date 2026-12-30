import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5-kensington-ct-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5-kensington-ct-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5-kensington-ct-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5-kensington-ct-princeton",
  title: "5 Kensington Ct, Princeton",
  description:
    "Real estate photography of 5 Kensington Ct, a townhome with a two-story living room and a granite-island kitchen in Princeton, NJ, listed by Yael Zakut and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-25",
      source: { system: "hdphotohub", siteId: 403474 },
    },
  ],

  address: "5 Kensington Ct, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 5 Kensington Ct for Yael Zakut in October 2021. The listing shows a light-filled two-story living and dining room with hardwood floors, a kitchen with a granite island and stainless appliances, and a landscaped community entrance.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story entry and dining area with a plum accent wall"),
    image("main", "02-photo-02.jpg", "Living and dining room with hardwood floors and tall windows"),
    image("main", "03-photo-03.jpg", "Kitchen with a granite island, purple accent wall and stainless appliances"),
    image("main", "04-photo-04.jpg", "Bathroom with a double vanity and white door"),
    image("main", "05-photo-05.jpg", "Glass globe pendant beside a window"),
    image("main", "06-photo-06.jpg", "Wood-bladed ceiling fan"),
    image("main", "07-photo-07.jpg", "Townhome entry with a covered porch and plantings"),
    image("main", "08-photo-08.jpg", "Community entrance with a brick sign and mature trees"),
  ],
};
