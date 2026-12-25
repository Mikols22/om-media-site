import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/37-featherbed-ct-trenton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/37-featherbed-ct-trenton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/37-featherbed-ct-trenton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "37-featherbed-ct-trenton",
  title: "37 Featherbed Ct, Trenton",
  description:
    "Real estate photography of 37 Featherbed Ct, a brick townhome with bright rooms and a private patio in Trenton, NJ, listed by Amanda Botwood and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-23",
      source: { system: "hdphotohub", siteId: 1022644 },
    },
  ],

  address: "37 Featherbed Ct, Trenton, NJ",
  locality: "Trenton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Amanda Botwood",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Trenton listing in June 2023.",
    "The photos show a brick townhome row, a crisp staircase, a dining area with bookshelves, a renovated bath and a covered patio and deck backing onto trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick townhomes with landscaped front"),
    image("main", "02-photo-02.jpg", "Staircase with white walls"),
    image("main", "03-photo-03.jpg", "Dining area with bookshelves and pendant light"),
    image("main", "04-photo-04.jpg", "Bathroom with white vanity and mirror"),
    image("main", "05-photo-05.jpg", "Hallway with plant and doorways"),
    image("main", "06-photo-06.jpg", "Room with desk and dark cabinet"),
    image("main", "07-photo-07.jpg", "Covered patio with stone floor and fence"),
    image("main", "08-photo-08.jpg", "Deck with white railing overlooking trees"),
  ],
};
