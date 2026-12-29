import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1903-rose-valley-way-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1903-rose-valley-way-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1903-rose-valley-way-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1903-rose-valley-way-ambler",
  title: "1903 Rose Valley Way, Ambler",
  description:
    "Real estate photography of 1903 Rose Valley Way, a brick colonial with a fireplace living room, bright bedrooms and a garden yard in Ambler, PA, listed by Wendie Steffens. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-03",
      source: { system: "hdphotohub", siteId: 493462 },
    },
  ],

  address: "1903 Rose Valley Way, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1903 Rose Valley Way in March 2022.",
    "The photos show a brick facade with dormers behind a picket fence, a living room with a white fireplace, sunny bedrooms with wood floors and a garden with a tent pavilion.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial behind a wood picket fence and evergreens"),
    image("main", "02-photo-02.jpg", "Brick home with dormer windows and a front garden"),
    image("main", "03-photo-03.jpg", "Living room with a white fireplace and armchairs"),
    image("main", "04-photo-04.jpg", "Bedroom with wood floors and blue walls"),
    image("main", "05-photo-05.jpg", "Bedroom with a desk and floral curtains"),
    image("main", "06-photo-06.jpg", "Bathroom with a vanity and floral window treatment"),
    image("main", "07-photo-07.jpg", "Side garden path leading to a white pavilion tent"),
    image("main", "08-photo-08.jpg", "Rear of the brick home with a fenced yard"),
  ],
};
