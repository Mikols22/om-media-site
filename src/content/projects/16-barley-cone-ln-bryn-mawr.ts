import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/16-barley-cone-ln-bryn-mawr";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/16-barley-cone-ln-bryn-mawr/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/16-barley-cone-ln-bryn-mawr.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "16-barley-cone-ln-bryn-mawr",
  title: "16 Barley Cone Ln, Bryn Mawr",
  description:
    "Real estate photography of 16 Barley Cone Ln, a brick colonial with an arched doorway, marble kitchen and walled garden in Bryn Mawr, PA, listed by Ali Ogelsby.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-06",
      source: { system: "hdphotohub", siteId: 236452 },
    },
  ],

  address: "16 Barley Cone Ln, Bryn Mawr, PA",
  locality: "Bryn Mawr, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 16 Barley Cone Ln in Bryn Mawr in April 2021.",
    "A painted-brick facade, an arched front door, a marble-topped kitchen with pendant lights, a checkerboard-floor laundry and a brick-walled garden stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial with a long driveway and flagpole"),
    image("main", "02-photo-02.jpg", "Arched front doorway set in brick"),
    image("main", "03-photo-03.jpg", "Living room seen through an arched doorway"),
    image("main", "04-photo-04.jpg", "Kitchen with a marble island and pendant lights"),
    image("main", "05-photo-05.jpg", "Laundry room with a checkerboard floor"),
    image("main", "06-photo-06.jpg", "Bedroom with a window and soft blue accents"),
    image("main", "07-photo-07.jpg", "Brick garden wall with a black gate"),
    image("main", "08-photo-08.jpg", "Rear of the home with a green lawn"),
  ],
};
