import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/89-pinchers-point-rd-phillipsburg";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/89-pinchers-point-rd-phillipsburg/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/89-pinchers-point-rd-phillipsburg.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "89-pinchers-point-rd-phillipsburg",
  title: "89 Pinchers Point Rd, Phillipsburg",
  description:
    "Real estate photography of 89 Pinchers Point Rd, a home on wooded acreage with valley views in Phillipsburg, NJ, listed by Dave Marcolla and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-22",
      source: { system: "hdphotohub", siteId: 589610 },
    },
  ],

  address: "89 Pinchers Point Rd, Phillipsburg, NJ",
  locality: "Phillipsburg, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 89 Pinchers Point Rd in May 2022.",
    "The photos show a tree-lined drive, a fire pit with seating, aerial views over forested hills, a cosy bedroom with a sleigh bed, a deck overlooking the yard and a bright bedroom with wood trim.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Tree-lined driveway through the woods"),
    image("main", "02-photo-02.jpg", "Fire pit with seating beside the home"),
    image("main", "03-photo-03.jpg", "Aerial view of the home among trees"),
    image("main", "04-photo-04.jpg", "Aerial view over forested hills and valley"),
    image("main", "05-photo-05.jpg", "Bathroom with a pendant light and flag"),
    image("main", "06-photo-06.jpg", "Bedroom with a sleigh bed and blue bedding"),
    image("main", "07-photo-07.jpg", "Deck overlooking the lawn and woods"),
    image("main", "08-photo-08.jpg", "Bedroom with wood trim and twin beds"),
  ],
};
