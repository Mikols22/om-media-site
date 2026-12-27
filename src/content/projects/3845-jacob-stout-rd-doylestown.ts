import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3845-jacob-stout-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3845-jacob-stout-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3845-jacob-stout-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3845-jacob-stout-rd-doylestown",
  title: "3845 Jacob Stout Rd, Doylestown",
  description:
    "Real estate photography of 3845 Jacob Stout Rd, a brick-front townhome with open-space views in Doylestown, PA, listed by Robyn O'Hara and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-17",
      source: { system: "hdphotohub", siteId: 791445 },
    },
  ],

  address: "3845 Jacob Stout Rd, Doylestown, PA",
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
    "OM Media photographed 3845 Jacob Stout Rd in November 2022.",
    "The photos show a brick-front townhome, a breakfast nook beside the living room, a deck overlooking open meadow and a finished lower level with an office.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front townhome with landscaped lawn"),
    image("main", "02-photo-02.jpg", "Breakfast nook with a round table and pendant light beside the living room"),
    image("main", "03-photo-03.jpg", "Deck view over open meadow and trees"),
    image("main", "04-photo-04.jpg", "Bathroom with a white vanity and glass shower"),
    image("main", "05-photo-05.jpg", "Bedroom with white bedding and a window"),
    image("main", "06-photo-06.jpg", "Finished lower level with a desk and exercise bike"),
    image("main", "07-photo-07.jpg", "Aerial view of the townhome row and lawn"),
    image("main", "08-photo-08.jpg", "Front of the townhome beside the parking area"),
  ],
};
