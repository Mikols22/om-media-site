import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/55-ruthies-way-chalfont";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/55-ruthies-way-chalfont/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/55-ruthies-way-chalfont.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "55-ruthies-way-chalfont",
  title: "55 Ruthies Way, Chalfont",
  description:
    "Real estate photography of 55 Ruthies Way, a newer two-story home with a covered porch and a finished lower level in Chalfont, PA, listed by Robyn O'Hara.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-18",
      source: { system: "hdphotohub", siteId: 299406 },
    },
  ],

  address: "55 Ruthies Way, Chalfont, PA",
  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 55 Ruthies Way in Chalfont in June 2021.",
    "Highlights include a furnished covered porch, a built-in mudroom bench, a bright finished lower level and a kitchen with dark cabinetry and a gas cooktop.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Covered porch with a navy outdoor sectional, seen through French doors"),
    image("main", "02-photo-02.jpg", "Mudroom with white built-in cubbies, hooks and a bench"),
    image("main", "03-photo-03.jpg", "Finished lower level with recessed lighting and colourful modern seating"),
    image("main", "04-photo-04.jpg", "Walk-in closet lined with white shelving and hanging rails"),
    image("main", "05-photo-05.jpg", "Bathroom with a double vanity and granite countertop"),
    image("main", "06-photo-06.jpg", "Hallway with dark hardwood floors leading to a bedroom"),
    image("main", "07-photo-07.jpg", "Kitchen gas cooktop under a dark wood range hood with a tile backsplash"),
    image("main", "08-photo-08.jpg", "Front of the two-story home with a covered porch, garage and young landscaping"),
  ],
};
