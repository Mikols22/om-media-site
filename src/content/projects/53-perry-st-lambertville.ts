import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/53-perry-st-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/53-perry-st-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/53-perry-st-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "53-perry-st-lambertville",
  title: "53 Perry St, Lambertville",
  description:
    "Real estate photography of 53 Perry St, a charming twin home with a front porch, wood-beamed kitchen and backyard deck in Lambertville, NJ, listed by Stefan Dahlmark. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-22",
      source: { system: "hdphotohub", siteId: 218607 },
    },
  ],

  address: "53 Perry St, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 53 Perry St for Stefan Dahlmark in March 2021.",
    "The photos show cosy living and dining rooms, a kitchen with wood ceiling beams and a deck overlooking the yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a blue sofa, red leather chair and patterned rug"),
    image("main", "02-photo-02.jpg", "Dining room with a round table, ceiling fan and staircase"),
    image("main", "03-photo-03.jpg", "Kitchen with wood-panelled walls, ceiling beams and a white bistro table"),
    image("main", "04-photo-04.jpg", "Backyard deck with seating and a garden"),
    image("main", "05-photo-05.jpg", "Rear of the home with a fenced yard"),
    image("main", "06-photo-06.jpg", "Bathroom with framed prints, a tub and white shutters"),
    image("main", "07-photo-07.jpg", "Bedroom with soft yellow curtains and a patterned quilt"),
    image("main", "08-photo-08.jpg", "Front porch of the home on Perry Street"),
  ],
};
