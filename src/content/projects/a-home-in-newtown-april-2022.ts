import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-newtown-april-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-newtown-april-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-newtown-april-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-newtown-april-2022",
  title: "A Poolside Retreat — Newtown",
  description:
    "Photography of a family home with a free-form pool, a cheerful bar with pink stools and a wooded backyard in Newtown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-28",
      source: { system: "hdphotohub", siteId: 550144 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Newtown home in April 2022.",
    "The photos show a kitchen with a stainless range hood, a breakfast bar lined with pink stools, calm bedrooms and a curving pool and spa behind the house.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with a three-car garage and curving driveway among spring trees"),
    image("main", "02-photo-02.jpg", "Bar area with pink stools, wood stairs and a wall-mounted television"),
    image("main", "03-photo-03.jpg", "Kitchen with a stainless range hood, wood-framed windows and granite counters"),
    image("main", "04-photo-04.jpg", "Bedroom with a pale yellow bed and blue headboard"),
    image("main", "05-photo-05.jpg", "Bedroom with floral bedding and wood furniture"),
    image("main", "06-photo-06.jpg", "Bathroom with a white vanity and walk-in shower"),
    image("main", "07-photo-07.jpg", "Wooded backyard with green lawn"),
    image("main", "08-photo-08.jpg", "Free-form pool and spa beside the deck and screened porch"),
  ],
};
