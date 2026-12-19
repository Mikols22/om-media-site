import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/new-construction-west-chester";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/new-construction-west-chester/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/new-construction-west-chester.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "new-construction-west-chester",
  title: "New Construction — West Chester",
  description:
    "New houses in West Chester for Christine Leigh's development, across two shoots.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-14",
      source: { system: "hdphotohub", siteId: 1355065 },
    },
    {
      id: "s298861",
      label: "June 2021",
      date: "2021-06-18",
      source: { system: "hdphotohub", siteId: 298861 },
    },
  ],

  locality: "West Chester, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Christine Leigh",
      role: "Developer",
    },
  ],

  intro: [
    "Fresh construction ready for buyers: white kitchens, open stairs and porches onto the woods.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "New Construction — West Chester — photo 1"),
    image("main", "02-photo-02.jpg", "New Construction — West Chester — photo 2"),
    image("main", "03-photo-03.jpg", "New Construction — West Chester — photo 3"),
    image("main", "04-photo-04.jpg", "New Construction — West Chester — photo 4"),
    image("main", "05-photo-05.jpg", "New Construction — West Chester — photo 5"),
    image("main", "06-photo-06.jpg", "New Construction — West Chester — photo 6"),
    image("main", "07-photo-07.jpg", "New Construction — West Chester — photo 7"),
    image("main", "08-photo-08.jpg", "New Construction — West Chester — photo 8"),
    image("s298861", "01-photo-01.jpg", "New Construction — West Chester — photo 1"),
    image("s298861", "02-photo-02.jpg", "New Construction — West Chester — photo 2"),
    image("s298861", "03-photo-03.jpg", "New Construction — West Chester — photo 3"),
    image("s298861", "04-photo-04.jpg", "New Construction — West Chester — photo 4"),
    image("s298861", "05-photo-05.jpg", "New Construction — West Chester — photo 5"),
    image("s298861", "06-photo-06.jpg", "New Construction — West Chester — photo 6"),
    image("s298861", "07-photo-07.jpg", "New Construction — West Chester — photo 7"),
    image("s298861", "08-photo-08.jpg", "New Construction — West Chester — photo 8"),
  ],
};
