import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1212-lakemont-rd-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1212-lakemont-rd-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1212-lakemont-rd-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1212-lakemont-rd-villanova",
  title: "1212 Lakemont Rd, Villanova",
  description:
    "Real estate photography of 1212 Lakemont Rd, a brick home with a covered porch, hot tub deck and terraced grounds in Villanova, PA, listed by Ali Ogelsby and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-20",
      source: { system: "hdphotohub", siteId: 320749 },
    },
  ],

  address: "1212 Lakemont Rd, Villanova, PA",
  locality: "Villanova, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Villanova listing in July 2021. The photos show a covered dining porch, a hot tub on the deck, a large wood deck with lounge seating and aerial views of the brick home amid lush landscaping.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Covered porch with a long dining table and ceiling fans"),
    image("main", "02-photo-02.jpg", "Deck with a hot tub overlooking the garden"),
    image("main", "03-photo-03.jpg", "Sitting room with a chaise and bright window"),
    image("main", "04-photo-04.jpg", "Large wood deck with lounge seating beneath a balcony"),
    image("main", "05-photo-05.jpg", "Aerial view of the home and landscaped grounds"),
    image("main", "06-photo-06.jpg", "Living room with hardwood floors, a staircase and sofas"),
    image("main", "07-photo-07.jpg", "Aerial view of the brick home among trees"),
    image("main", "08-photo-08.jpg", "Bedroom with soft pink walls and a ceiling fan"),
  ],
};
