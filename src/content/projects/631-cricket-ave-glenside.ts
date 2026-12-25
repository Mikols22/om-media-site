import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/631-cricket-ave-glenside";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/631-cricket-ave-glenside/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/631-cricket-ave-glenside.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "631-cricket-ave-glenside",
  title: "631 Cricket Ave, Glenside",
  description:
    "Real estate photography of 631 Cricket Ave, a renovated home with a white kitchen and detached garage in Glenside, PA, listed by Katy Keyes and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-19",
      source: { system: "hdphotohub", siteId: 1051709 },
    },
  ],

  address: "631 Cricket Ave, Glenside, PA",
  locality: "Glenside, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katy Keyes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Glenside listing in July 2023.",
    "The photos show a bright, freshly finished interior with warm wood floors, a white kitchen with an island, a marble-tiled bath and a generous yard with a detached garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of the home with lawn and mature trees"),
    image("main", "02-photo-02.jpg", "Wide side yard with green lawn"),
    image("main", "03-photo-03.jpg", "Open living space with wood floors and white walls"),
    image("main", "04-photo-04.jpg", "Bathroom with marble-look tile and white vanity"),
    image("main", "05-photo-05.jpg", "White kitchen with island and stainless appliances"),
    image("main", "06-photo-06.jpg", "Back door with glass panels off the kitchen"),
    image("main", "07-photo-07.jpg", "Interior of detached garage with white walls"),
    image("main", "08-photo-08.jpg", "Side driveway leading to the garage"),
  ],
};
