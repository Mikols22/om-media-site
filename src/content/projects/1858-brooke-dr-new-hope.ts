import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1858-brooke-dr-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1858-brooke-dr-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1858-brooke-dr-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1858-brooke-dr-new-hope",
  title: "1858 Brooke Dr, New Hope",
  description:
    "Real estate photography of 1858 Brooke Dr, a Craftsman-style home with a stone accent wall, game room and vaulted living spaces in New Hope, PA, listed by Dana Lansing and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-27",
      source: { system: "hdphotohub", siteId: 747359 },
    },
  ],

  address: "1858 Brooke Dr, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1858 Brooke Dr in September 2022.",
    "The photos show a Craftsman exterior with stone accents, a sunlit dining room, a vaulted living room with a fireplace, a bedroom with a stone wall, a bar and a game room with a pool table.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Craftsman-style home with stone accents and a garden path"),
    image("main", "02-photo-02.jpg", "Dining room with a white table and tall windows"),
    image("main", "03-photo-03.jpg", "Sunroom with candles and a table"),
    image("main", "04-photo-04.jpg", "Vaulted living room with a fireplace and beams"),
    image("main", "05-photo-05.jpg", "Bedroom with a stone accent wall"),
    image("main", "06-photo-06.jpg", "Bar with stools beneath exposed beams"),
    image("main", "07-photo-07.jpg", "Game room with an orange-felt pool table"),
    image("main", "08-photo-08.jpg", "Rear of the home with a gabled glass wall and lawn"),
  ],
};
