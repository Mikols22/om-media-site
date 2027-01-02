import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-glenside-march-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-glenside-march-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-glenside-march-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-glenside-march-2021",
  title: "A Wooded Retreat with a Screened Porch — Glenside",
  description:
    "Photography of a home set among mature trees with a red front door, a granite-island kitchen and a screened porch in Glenside, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-04",
      source: { system: "hdphotohub", siteId: 216972 },
    },
  ],

  locality: "Glenside, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Glenside home in March 2021.",
    "The photos show a wooded lot, a welcoming red door, a kitchen with dark wood cabinets and a granite island, and a screened porch for dining.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home among mature trees on a snowy lawn"),
    image("main", "02-photo-02.jpg", "Entry with a red front door and a framed map"),
    image("main", "03-photo-03.jpg", "Kitchen with dark wood cabinets and a granite island"),
    image("main", "04-photo-04.jpg", "Screened porch with a dining table and ceiling fan"),
    image("main", "05-photo-05.jpg", "Bathroom with a double vanity and tile wainscot"),
    image("main", "06-photo-06.jpg", "Bathroom with a soaking tub and glass shower"),
    image("main", "07-photo-07.jpg", "Lower-level workshop with shelving and exposed ceiling"),
    image("main", "08-photo-08.jpg", "Rear of the home seen across the wooded yard"),
  ],
};
