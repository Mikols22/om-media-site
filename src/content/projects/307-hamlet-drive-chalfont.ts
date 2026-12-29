import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/307-hamlet-drive-chalfont";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/307-hamlet-drive-chalfont/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/307-hamlet-drive-chalfont.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "307-hamlet-drive-chalfont",
  title: "307 Hamlet Drive, Chalfont",
  description:
    "Real estate photography of 307 Hamlet Drive, a brick-front colonial with a red front door, granite kitchen and soaking-tub bath in Chalfont, PA, listed by Caryn Black. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-31",
      source: { system: "hdphotohub", siteId: 522841 },
    },
  ],

  address: "307 Hamlet Drive, Chalfont, PA",
  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 307 Hamlet Drive in March 2022.",
    "The photos show a foyer with a bright red door and chandelier, an open kitchen with granite counters, a main bath with a soaking tub and the home's brick facade and two-car garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Foyer with a red front door and sidelight windows"),
    image("main", "02-photo-02.jpg", "Brass chandelier in the dining room"),
    image("main", "03-photo-03.jpg", "Open kitchen with a granite island and family room beyond"),
    image("main", "04-photo-04.jpg", "Powder room with a pedestal sink and round mirror"),
    image("main", "05-photo-05.jpg", "Main bathroom with a soaking tub and double vanity"),
    image("main", "06-photo-06.jpg", "Bright empty bedroom with carpet"),
    image("main", "07-photo-07.jpg", "Brick-front colonial with a two-car garage"),
    image("main", "08-photo-08.jpg", "Front of the home with a landscaped lawn"),
  ],
};
