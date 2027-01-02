import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1005-s-2nd-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1005-s-2nd-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1005-s-2nd-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1005-s-2nd-st-philadelphia",
  title: "1005 S 2nd St, Philadelphia",
  description:
    "Real estate photography of 1005 S 2nd St, a city home with an open kitchen, private deck and spacious studio space in Philadelphia, PA, listed by Franz Rabauer. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-08",
      source: { system: "hdphotohub", siteId: 194291 },
    },
  ],

  address: "1005 S 2nd St, Philadelphia, NJ",
  locality: "Philadelphia, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Franz Rabauer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1005 S 2nd St for Franz Rabauer in January 2021.",
    "The photos show a kitchen with a large pendant and breakfast bar, a comfortable family room, a wooded rear deck and a large creative studio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Street view of the home on a Philadelphia corner"),
    image("main", "02-photo-02.jpg", "Kitchen with a white pendant light and breakfast bar"),
    image("main", "03-photo-03.jpg", "Rear deck beside a large tree"),
    image("main", "04-photo-04.jpg", "Bathroom with a colourful abstract print"),
    image("main", "05-photo-05.jpg", "Family room with sofas and a leather ottoman"),
    image("main", "06-photo-06.jpg", "Covered entry with exposed beams"),
    image("main", "07-photo-07.jpg", "Large studio space with exposed ceiling and work tables"),
    image("main", "08-photo-08.jpg", "Bedroom with double closets and carpet"),
  ],
};
