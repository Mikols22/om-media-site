import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2229-oakdale-ave-glenside";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2229-oakdale-ave-glenside/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2229-oakdale-ave-glenside.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2229-oakdale-ave-glenside",
  title: "2229 Oakdale Ave, Glenside",
  description:
    "Real estate photography of 2229 Oakdale Ave, a classic home with a covered front porch and rear deck in Glenside, PA, listed by Franz Rabauer and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-02",
      source: { system: "hdphotohub", siteId: 951529 },
    },
  ],

  address: "2229 Oakdale Ave, Glenside, PA",
  locality: "Glenside, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Franz Rabauer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2229 Oakdale Ave in May 2023.",
    "The listing shows a welcoming front porch, an open living room, a kitchen with a granite island and stainless appliances, and a spacious rear deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey home with a covered front porch behind a mature tree in Glenside"),
    image("main", "02-photo-02.jpg", "Living room with a sectional sofa, blue rug and a staircase"),
    image("main", "03-photo-03.jpg", "Kitchen with dark wood cabinets, an island and stainless-steel appliances"),
    image("main", "04-photo-04.jpg", "Kitchen island with granite counters and an adjoining dining area"),
    image("main", "05-photo-05.jpg", "Entry hall with a white staircase and light blue walls"),
    image("main", "06-photo-06.jpg", "Bathroom with a tub, blue curtain and a window"),
    image("main", "07-photo-07.jpg", "Finished lower level with shelves and a staircase"),
    image("main", "08-photo-08.jpg", "Rear deck with outdoor seating beside the house"),
  ],
};
