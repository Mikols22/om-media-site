import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/613-e-hancock-st-lansdale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/613-e-hancock-st-lansdale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/613-e-hancock-st-lansdale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "613-e-hancock-st-lansdale",
  title: "613 E Hancock St, Lansdale",
  description:
    "Real estate photography of 613 E Hancock St, a renovated brick colonial with refinished wood floors, a white kitchen and a two-car garage in Lansdale, PA, listed by Katy Keyes. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-26",
      source: { system: "hdphotohub", siteId: 550184 },
    },
  ],

  address: "613 E Hancock St, Lansdale, PA",
  locality: "Lansdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katy Keyes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 613 E Hancock St in April 2022.",
    "Standouts include gleaming hardwood throughout, a white kitchen with a marble-look island, a modern tiled bath and a spacious open basement.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red brick colonial with a front lawn and mature trees"),
    image("main", "02-photo-02.jpg", "Open living room with refinished wood floors and recessed lighting"),
    image("main", "03-photo-03.jpg", "White kitchen with a marble-look island and stainless appliances"),
    image("main", "04-photo-04.jpg", "Mudroom with a door open to the backyard"),
    image("main", "05-photo-05.jpg", "Bright empty bedroom with wood floors"),
    image("main", "06-photo-06.jpg", "Bathroom with large grey tile and a walk-in shower"),
    image("main", "07-photo-07.jpg", "Unfinished basement with exposed joists and stairs"),
    image("main", "08-photo-08.jpg", "Side of the home with a two-car garage and driveway"),
  ],
};
