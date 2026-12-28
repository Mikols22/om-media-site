import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3600-jacob-stout-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3600-jacob-stout-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3600-jacob-stout-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3600-jacob-stout-rd-doylestown",
  title: "3600 Jacob Stout Rd, Doylestown",
  description:
    "Real estate photography of 3600 Jacob Stout Rd, a brick-front townhome with a courtyard patio in Doylestown, PA, listed by Robyn O'Hara and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-13",
      source: { system: "hdphotohub", siteId: 612831 },
    },
  ],

  address: "3600 Jacob Stout Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3600 Jacob Stout Rd in June 2022.",
    "The photos show a brick townhome entry, a living room with a blue sofa, a kitchen open to dining, a glass shower, a bright bedroom and a paved courtyard with seating.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front entry with a black door and evergreen"),
    image("main", "02-photo-02.jpg", "Living room with a blue sofa and hardwood floors"),
    image("main", "03-photo-03.jpg", "Kitchen island open to the dining area"),
    image("main", "04-photo-04.jpg", "Family room with a staircase and blue sofa"),
    image("main", "05-photo-05.jpg", "Bathroom with a glass shower and granite vanity"),
    image("main", "06-photo-06.jpg", "Bedroom with a blue bedspread and wreath"),
    image("main", "07-photo-07.jpg", "Paved courtyard with patio seating"),
    image("main", "08-photo-08.jpg", "Row of brick-front townhomes"),
  ],
};
