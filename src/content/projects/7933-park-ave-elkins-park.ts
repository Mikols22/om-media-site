import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7933-park-ave-elkins-park";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7933-park-ave-elkins-park/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7933-park-ave-elkins-park.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7933-park-ave-elkins-park",
  title: "7933 Park Ave, Elkins Park",
  description:
    "Real estate photography of 7933 Park Ave, a white home on lush, garden-filled grounds in Elkins Park, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-19",
      source: { system: "hdphotohub", siteId: 766426 },
    },
  ],

  address: "7933 Park Ave, Elkins Park, PA",
  locality: "Elkins Park, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 7933 Park Ave in October 2022.",
    "The photos show a gabled white home on a sweeping lawn, a gracious front entry and wooded gardens with winding stone paths.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White gabled home on a broad lawn with a large tree"),
    image("main", "02-photo-02.jpg", "Front entry with a double door and plantings"),
    image("main", "03-photo-03.jpg", "Aerial view of the home among colourful trees"),
    image("main", "04-photo-04.jpg", "Stone path along a lush garden"),
    image("main", "05-photo-05.jpg", "Wooded backyard with a lawn and shed"),
    image("main", "06-photo-06.jpg", "Garden lawn bordered by tall trees"),
    image("main", "07-photo-07.jpg", "Side of the home with a green staircase"),
    image("main", "08-photo-08.jpg", "Garden path through dense greenery"),
  ],
};
