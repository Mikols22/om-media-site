import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/30-woodside-ln-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/30-woodside-ln-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/30-woodside-ln-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "30-woodside-ln-new-hope",
  title: "30 Woodside Ln, New Hope",
  description:
    "Real estate photography of 30 Woodside Ln, a home with a cherry kitchen, formal dining room and wide lawn in New Hope, PA, listed by Mary Mazza and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2022",
      date: "2022-08-19",
      source: { system: "hdphotohub", siteId: 744640 },
    },
  ],

  address: "30 Woodside Ln, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mary Mazza",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 30 Woodside Ln in August 2022.",
    "The photos show a kitchen with cherry cabinets and an island, a dining room with wainscoting and a chandelier, a home office, an exercise room and the home's broad lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Kitchen with cherry cabinets and a dining table"),
    image("main", "02-photo-02.jpg", "Dining room with a chandelier and wainscoting"),
    image("main", "03-photo-03.jpg", "Home office with a desk and bookshelves"),
    image("main", "04-photo-04.jpg", "Exercise room with equipment and a window"),
    image("main", "05-photo-05.jpg", "Bathroom with a double vanity and grey cabinets"),
    image("main", "06-photo-06.jpg", "Cherry built-in cabinet"),
    image("main", "07-photo-07.jpg", "Rear of the home on a broad lawn"),
    image("main", "08-photo-08.jpg", "Kitchen with cherry cabinets and granite counters"),
  ],
};
