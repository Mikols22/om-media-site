import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1810-supplee-rd-lansdale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1810-supplee-rd-lansdale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1810-supplee-rd-lansdale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1810-supplee-rd-lansdale",
  title: "1810 Supplee Rd, Lansdale",
  description:
    "Real estate photography of 1810 Supplee Rd, a freshly updated Cape Cod with gleaming wood floors, a built-in library wall and bright bedrooms in Lansdale, PA, listed by Cary Simons. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-14",
      source: { system: "hdphotohub", siteId: 525462 },
    },
  ],

  address: "1810 Supplee Rd, Lansdale, PA",
  locality: "Lansdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1810 Supplee Rd in April 2022.",
    "The photos show a cheerful dining room with a modern chandelier, sunny living spaces with new wood floors, a home office lined with bookshelves and airy dormer bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cape Cod home with a detached garage under blossoming spring trees"),
    image("main", "02-photo-02.jpg", "Dining area with white chairs and a modern chandelier"),
    image("main", "03-photo-03.jpg", "Empty living room with wood floors and large windows to the trees"),
    image("main", "04-photo-04.jpg", "Home office with a full wall of bookshelves and a desk"),
    image("main", "05-photo-05.jpg", "Bright carpeted bedroom with two windows"),
    image("main", "06-photo-06.jpg", "Dormer bedroom with a sloped ceiling and carpet"),
    image("main", "07-photo-07.jpg", "Unfinished basement with stairs and a water heater"),
    image("main", "08-photo-08.jpg", "Hallway with a built-in linen cabinet and wood floors"),
  ],
};
