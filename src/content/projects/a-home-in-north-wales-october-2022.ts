import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-north-wales-october-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-north-wales-october-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-north-wales-october-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-north-wales-october-2022",
  title: "A Classic New-Build Colonial — North Wales",
  description:
    "Real estate photography of a new colonial-style home with a side-entry garage and broad lawn in North Wales, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-06",
      source: { system: "hdphotohub", siteId: 750367 },
    },
  ],

  locality: "North Wales, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this North Wales, PA home in October 2022.",
    "The photos show the home from several angles, with its cream siding, white trim, gabled roofline, garage wing and wide green lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of the colonial with cream siding and white trim"),
    image("main", "02-photo-02.jpg", "Angled view of the home and lawn"),
    image("main", "03-photo-03.jpg", "Front view with the chimney and gabled roof"),
    image("main", "04-photo-04.jpg", "Side view of the home and garage wing"),
    image("main", "05-photo-05.jpg", "Home with a car in the driveway"),
    image("main", "06-photo-06.jpg", "Front view across the lawn under blue sky"),
    image("main", "07-photo-07.jpg", "Corner view of the home and garage"),
  ],
};
