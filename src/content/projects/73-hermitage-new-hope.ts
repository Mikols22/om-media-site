import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/73-hermitage-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/73-hermitage-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/73-hermitage-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "73-hermitage-new-hope",
  title: "73 Hermitage, New Hope",
  description:
    "Real estate photography of 73 Hermitage, a townhome with a balcony overlooking green space in New Hope, PA, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-11",
      source: { system: "hdphotohub", siteId: 615531 },
    },
  ],

  address: "73 Hermitage, New Hope, PA",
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
    "OM Media photographed 73 Hermitage in June 2022.",
    "The photos show a brick-and-siding townhome, a wood staircase, a white kitchen, an open living area with hardwood floors, a grey-and-white bath and a balcony facing the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome exterior with a garden walk"),
    image("main", "02-photo-02.jpg", "Entry with a wood staircase and front door"),
    image("main", "03-photo-03.jpg", "White kitchen with white appliances"),
    image("main", "04-photo-04.jpg", "Open living area with hardwood floors"),
    image("main", "05-photo-05.jpg", "Dining table set with a pink orchid"),
    image("main", "06-photo-06.jpg", "Bathroom with a grey wall and gold mirror"),
    image("main", "07-photo-07.jpg", "Bright room with sliding doors"),
    image("main", "08-photo-08.jpg", "Balcony overlooking a green lawn and trees"),
  ],
};
