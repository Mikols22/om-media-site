import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3745-concord-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3745-concord-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3745-concord-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3745-concord-rd-doylestown",
  title: "3745 Concord Rd, Doylestown",
  description:
    "Real estate photography of 3745 Concord Rd, a stone home on landscaped grounds in Doylestown, PA, listed by Lisa Povlow and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-18",
      source: { system: "hdphotohub", siteId: 565166 },
    },
  ],

  address: "3745 Concord Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3745 Concord Rd in May 2022.",
    "The photos show the property from above, a stone home with gardens, a cherry kitchen with island seating, a sunroom, a game room, a bath with a glass shower, an upstairs landing and a garden patio with a pergola.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the stone home and gardens"),
    image("main", "02-photo-02.jpg", "Stone home with landscaped walk"),
    image("main", "03-photo-03.jpg", "Kitchen with cherry cabinets and island seating"),
    image("main", "04-photo-04.jpg", "Sunroom with windows and ceiling fan"),
    image("main", "05-photo-05.jpg", "Game room with a ping-pong table"),
    image("main", "06-photo-06.jpg", "Bathroom with a dark vanity and glass shower"),
    image("main", "07-photo-07.jpg", "Upstairs landing with a white railing"),
    image("main", "08-photo-08.jpg", "Garden patio with a pergola and dining set"),
  ],
};
