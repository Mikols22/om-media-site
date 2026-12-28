import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/10-erwinna-valley-way-erwinna";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/10-erwinna-valley-way-erwinna/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/10-erwinna-valley-way-erwinna.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "10-erwinna-valley-way-erwinna",
  title: "10 Erwinna Valley Way, Erwinna",
  description:
    "Real estate photography of 10 Erwinna Valley Way, a colonial on expansive lawns in Erwinna, PA, listed by Jeff Lavine and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-20",
      source: { system: "hdphotohub", siteId: 623025 },
    },
  ],

  address: "10 Erwinna Valley Way, Erwinna, PA",
  locality: "Erwinna, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 10 Erwinna Valley Way in June 2022.",
    "The photos show a colonial across wide lawns, a kitchen with an island and breakfast area, a stone fireplace, a home office, a bath with a soaking tub and a green backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home across a wide lawn"),
    image("main", "02-photo-02.jpg", "Long driveway and lawn"),
    image("main", "03-photo-03.jpg", "Kitchen with an island and breakfast area"),
    image("main", "04-photo-04.jpg", "Stone fireplace with a wood mantel"),
    image("main", "05-photo-05.jpg", "Home office with a desk and window"),
    image("main", "06-photo-06.jpg", "Bathroom with a soaking tub and double vanity"),
    image("main", "07-photo-07.jpg", "Landscaped yard with mature trees"),
    image("main", "08-photo-08.jpg", "Open green field behind the property"),
  ],
};
