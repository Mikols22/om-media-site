import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/225-rose-ln-haverford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/225-rose-ln-haverford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/225-rose-ln-haverford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "225-rose-ln-haverford",
  title: "225 Rose Ln, Haverford",
  description:
    "Real estate photography of 225 Rose Ln, a brick colonial with a blue fireplace room, marble spa bath and custom walk-in closet on wooded grounds in Haverford, PA, listed by Cary Simons. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-13",
      source: { system: "hdphotohub", siteId: 525453 },
    },
  ],

  address: "225 Rose Ln, Haverford, PA",
  locality: "Haverford, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 225 Rose Ln in April 2022.",
    "Standouts include a soft blue living room with a white fireplace, a marble shower with a freestanding tub, a fitted walk-in closet and a backyard play set among tall pines.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial behind a green lawn and tall trees"),
    image("main", "02-photo-02.jpg", "Backyard with a wooden play set and the brick home beyond"),
    image("main", "03-photo-03.jpg", "Bathroom corner with a soaking tub and potted plant"),
    image("main", "04-photo-04.jpg", "Living room with blue walls, a white fireplace and wood floors"),
    image("main", "05-photo-05.jpg", "Marble shower with glass door and walk-in closet beyond"),
    image("main", "06-photo-06.jpg", "Main bedroom with white bedding, dresser and television"),
    image("main", "07-photo-07.jpg", "Bathroom with a freestanding tub and marble-look shower"),
    image("main", "08-photo-08.jpg", "Custom walk-in closet with shelving and hanging space"),
  ],
};
