import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-sprucefield-ct-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-sprucefield-ct-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-sprucefield-ct-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7-sprucefield-ct-new-hope",
  title: "7 Sprucefield Ct, New Hope",
  description:
    "Real estate photography of 7 Sprucefield Ct, a colonial with a circular drive, Palladian-windowed family room and hillside views in New Hope, PA, listed by Gina Spaziano.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-14",
      source: { system: "hdphotohub", siteId: 246241 },
    },
  ],

  address: "7 Sprucefield Ct, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 7 Sprucefield Ct in New Hope in April 2021.",
    "A circular drive around a flowering tree, a family room with a wall of arched windows, a primary bath with a soaking tub and aerial views over wooded hills stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial with a front porch and circular drive"),
    image("main", "02-photo-02.jpg", "Circular drive around a flowering tree"),
    image("main", "03-photo-03.jpg", "Bathroom with a gold-framed mirror"),
    image("main", "04-photo-04.jpg", "Breakfast nook with a chandelier and bay window"),
    image("main", "05-photo-05.jpg", "Family room with arched Palladian windows"),
    image("main", "06-photo-06.jpg", "Primary bath with a soaking tub under windows"),
    image("main", "07-photo-07.jpg", "Rear of the colonial with a deck"),
    image("main", "08-photo-08.jpg", "Aerial of the home with wooded hills beyond"),
  ],
};
