import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/50-dunkard-church-rd-stockton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/50-dunkard-church-rd-stockton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/50-dunkard-church-rd-stockton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "50-dunkard-church-rd-stockton",
  title: "50 Dunkard Church Rd, Stockton",
  description:
    "A shingle-style estate in Stockton on open land — a two-storey library, a big white kitchen, a games room and a riding ring.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-01",
      source: { system: "hdphotohub", siteId: 1619962 },
    },
    {
      id: "s589694",
      label: "May 2022",
      date: "2022-05-24",
      source: { system: "hdphotohub", siteId: 589694 },
    },
    {
      id: "s253772",
      label: "May 2021",
      date: "2021-05-13",
      source: { system: "hdphotohub", siteId: 253772 },
    },
    {
      id: "dec-2020",
      label: "December 2020",
      date: "2020-12-18",
      source: { system: "hdphotohub", siteId: 190222 },
    },
  ],

  address: "50 Dunkard Church Rd, Stockton, NJ",
  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Set in farmland with a riding ring and open fields, the house is grand but bright: a two-storey library with a ladder, a white kitchen with a big island, a great room with a stone fireplace, and a games room. The aerials show the land around it.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The estate from the air"),
    image("main", "02-rear.jpg", "The back of the house over its fields"),
    image("main", "03-foyer.jpg", "The foyer"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-library.jpg", "The two-storey library"),
    image("main", "06-great-room.jpg", "The great room"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-games-room.jpg", "The games room"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-riding-ring.jpg", "The riding ring"),
    image("s589694", "01-photo-01.jpg", "50 Dunkard Church Rd, Stockton — photo 1"),
    image("s589694", "02-photo-02.jpg", "50 Dunkard Church Rd, Stockton — photo 2"),
    image("s589694", "03-photo-03.jpg", "50 Dunkard Church Rd, Stockton — photo 3"),
    image("s589694", "04-photo-04.jpg", "50 Dunkard Church Rd, Stockton — photo 4"),
    image("s589694", "05-photo-05.jpg", "50 Dunkard Church Rd, Stockton — photo 5"),
    image("s589694", "06-photo-06.jpg", "50 Dunkard Church Rd, Stockton — photo 6"),
    image("s589694", "07-photo-07.jpg", "50 Dunkard Church Rd, Stockton — photo 7"),
    image("s589694", "08-photo-08.jpg", "50 Dunkard Church Rd, Stockton — photo 8"),
    image("s253772", "01-photo-01.jpg", "50 Dunkard Church Rd, Stockton — photo 1"),
    image("s253772", "02-photo-02.jpg", "50 Dunkard Church Rd, Stockton — photo 2"),
    image("s253772", "03-photo-03.jpg", "50 Dunkard Church Rd, Stockton — photo 3"),
    image("s253772", "04-photo-04.jpg", "50 Dunkard Church Rd, Stockton — photo 4"),
    image("s253772", "05-photo-05.jpg", "50 Dunkard Church Rd, Stockton — photo 5"),
    image("s253772", "06-photo-06.jpg", "50 Dunkard Church Rd, Stockton — photo 6"),
    image("s253772", "07-photo-07.jpg", "50 Dunkard Church Rd, Stockton — photo 7"),
    image("s253772", "08-photo-08.jpg", "50 Dunkard Church Rd, Stockton — photo 8"),
    image("dec-2020", "01-winter.jpg", "The house in winter"),
    image("dec-2020", "02-stables.jpg", "The stables in snow"),
    image("dec-2020", "03-library.jpg", "The library"),
    image("dec-2020", "04-great-room.jpg", "The great room and stone fireplace"),
    image("dec-2020", "05-kitchen.jpg", "The kitchen"),
    image("dec-2020", "06-barn-aisle.jpg", "The barn aisle"),
    image("dec-2020", "07-barn.jpg", "The timber barn"),
    image("dec-2020", "08-horse.jpg", "A horse in the paddock"),
  ],
};
