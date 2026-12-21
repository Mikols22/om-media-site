import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/177-wyndham-woods-way-hatfield";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/177-wyndham-woods-way-hatfield/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/177-wyndham-woods-way-hatfield.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "177-wyndham-woods-way-hatfield",
  title: "177 Wyndham Woods Way, Hatfield",
  description:
    "Real estate photography of 177 Wyndham Woods Way, a carriage-style home with spring blossoms and a landscaped yard in Hatfield, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-25",
      source: { system: "hdphotohub", siteId: 2156606 },
    },
  ],

  address: "177 Wyndham Woods Way, Hatfield, PA",
  locality: "Hatfield, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 177 Wyndham Woods Way in Hatfield in April 2025.",
    "The photos show the home's front porch, a garage framed by a flowering cherry, a bright living room, a primary bedroom, a wood kitchen with stainless appliances and a landscaped backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with a front porch and white fence"),
    image("main", "02-photo-02.jpg", "Brick garage beneath a flowering cherry tree"),
    image("main", "03-photo-03.jpg", "Living room with a floral sofa and large windows"),
    image("main", "04-photo-04.jpg", "Bedroom with a ceiling fan and wood furniture"),
    image("main", "05-photo-05.jpg", "Kitchen with wood cabinets and stainless steel appliances"),
    image("main", "06-photo-06.jpg", "Room with a desk and white walls"),
    image("main", "07-photo-07.jpg", "Storage and workshop space"),
    image("main", "08-photo-08.jpg", "Rear of the home with garden beds and a green lawn"),
  ],
};
