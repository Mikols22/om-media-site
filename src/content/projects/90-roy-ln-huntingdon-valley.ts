import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/90-roy-ln-huntingdon-valley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/90-roy-ln-huntingdon-valley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/90-roy-ln-huntingdon-valley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "90-roy-ln-huntingdon-valley",
  title: "90 Roy Ln, Huntingdon Valley",
  description:
    "Real estate photography of 90 Roy Ln, a colonial with a red front door, formal dining room, vaulted breakfast room and wooded backyard in Huntingdon Valley, PA, listed by Cary Simons. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-04",
      source: { system: "hdphotohub", siteId: 489686 },
    },
  ],

  address: "90 Roy Ln, Huntingdon Valley, PA",
  locality: "Huntingdon Valley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 90 Roy Ln in March 2022.",
    "The photos show a dining room with a china hutch, a breakfast area under a vaulted ceiling with sliding doors, bright blue bedrooms and a backyard bordered by tall trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial with a red front door and landscaped lawn"),
    image("main", "02-photo-02.jpg", "Dining room with a wood table and china hutch"),
    image("main", "03-photo-03.jpg", "Breakfast area with a vaulted ceiling and sliding doors to the yard"),
    image("main", "04-photo-04.jpg", "Bedroom with soft blue walls and a ceiling fan"),
    image("main", "05-photo-05.jpg", "Bedroom with a wood bed and television"),
    image("main", "06-photo-06.jpg", "Bathroom with mustard walls and a tub"),
    image("main", "07-photo-07.jpg", "Backyard with tall pines and trees"),
    image("main", "08-photo-08.jpg", "Bathroom with a glass shower and blue walls"),
  ],
};
