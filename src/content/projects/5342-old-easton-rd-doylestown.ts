import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5342-old-easton-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5342-old-easton-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5342-old-easton-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5342-old-easton-rd-doylestown",
  title: "5342 Old Easton Rd, Doylestown",
  description:
    "Real estate photography of 5342 Old Easton Rd, a new white farmhouse-style home with an open staircase and a large kitchen island in Doylestown, PA, listed by Marissa Holmes and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-18",
      source: { system: "hdphotohub", siteId: 1180991 },
    },
    {
      id: "s753282",
      label: "October 2022",
      date: "2022-10-01",
      source: { system: "hdphotohub", siteId: 753282 },
    },
  ],

  address: "5342 Old Easton Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Marissa Holmes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 5342 Old Easton Rd in October 2023, with construction-stage exterior views from October 2022.",
    "The photos show a white farmhouse-style exterior with a front porch, an open staircase, a kitchen with a wood island and pendant lights, light wood floors, a double-sink bathroom and a walk-in closet.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of a new white farmhouse-style home with a covered porch"),
    image("main", "02-photo-02.jpg", "Entry with an open staircase and light wood floors"),
    image("main", "03-photo-03.jpg", "Kitchen with a wood island, white cabinets and pendant lights"),
    image("main", "04-photo-04.jpg", "Bright living area with large windows and light wood floors"),
    image("main", "05-photo-05.jpg", "Bathroom with a double-sink dark wood vanity"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and large windows"),
    image("main", "07-photo-07.jpg", "Walk-in closet with white shelving"),
    image("main", "08-photo-08.jpg", "Side view of the finished home on a green lawn"),
    image("s753282", "01-photo-01.jpg", "Construction-stage view of the home with a red-trimmed porch"),
    image("s753282", "02-photo-02.jpg", "Construction-stage view of the side of the home"),
    image("s753282", "03-photo-03.jpg", "Construction-stage view of the rear of the home"),
    image("s753282", "04-photo-04.jpg", "Construction-stage view of the home and garage"),
    image("s753282", "05-photo-05.jpg", "Construction-stage view of the front porch and gables"),
  ],
};
