import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2640-aquetong-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2640-aquetong-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2640-aquetong-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2640-aquetong-rd-new-hope",
  title: "2640 Aquetong Rd, New Hope",
  description:
    "Real estate photography of 2640 Aquetong Rd, a stone home with art-filled rooms and blooming wooded grounds in New Hope, PA, listed by Michael Cosdon and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-16",
      source: { system: "hdphotohub", siteId: 1416783 },
    },
  ],

  address: "2640 Aquetong Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Michael Cosdon",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2640 Aquetong Rd in April 2024.",
    "The photos show a stone home with a winding drive, bright art-filled living spaces, a bedroom with a vaulted ceiling and aerial views of gardens and blossoming trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Garden fountain surrounded by greenery"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace and gallery wall"),
    image("main", "03-photo-03.jpg", "Bright room with framed art and large windows"),
    image("main", "04-photo-04.jpg", "Bedroom with a ceiling fan and a garden view"),
    image("main", "05-photo-05.jpg", "Winding driveway leading to the stone home"),
    image("main", "06-photo-06.jpg", "Stone home with a curved front walk and trees"),
    image("main", "07-photo-07.jpg", "Aerial view of gardens and blossoming trees"),
    image("main", "08-photo-08.jpg", "Aerial view of the home among spring trees"),
  ],
};
