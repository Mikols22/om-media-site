import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/29-creek-run-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/29-creek-run-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/29-creek-run-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "29-creek-run-new-hope",
  title: "29 Creek Run, New Hope",
  description:
    "Real estate photography of 29 Creek Run, a brick-and-stone home with a home gym and countryside views in New Hope, PA, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-06",
      source: { system: "hdphotohub", siteId: 1305410 },
    },
  ],

  address: "29 Creek Run, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 29 Creek Run in February 2024.",
    "The photos show a brick and stone home, a living room with a fireplace, a white kitchen, a home gym, a spacious primary suite, a carriage-style garage and aerial views over rolling countryside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick and stone home with landscaping"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace and neutral furnishings"),
    image("main", "03-photo-03.jpg", "White kitchen with pendant lights"),
    image("main", "04-photo-04.jpg", "Home gym with equipment and framed art"),
    image("main", "05-photo-05.jpg", "Sitting area in the primary suite"),
    image("main", "06-photo-06.jpg", "Bedroom with a tufted headboard"),
    image("main", "07-photo-07.jpg", "Rear of the home with a carriage-style garage"),
    image("main", "08-photo-08.jpg", "Aerial view of the community and countryside"),
  ],
};
