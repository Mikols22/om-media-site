import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5180-militia-hill-rd-plymouth-meeting";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5180-militia-hill-rd-plymouth-meeting/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5180-militia-hill-rd-plymouth-meeting.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5180-militia-hill-rd-plymouth-meeting",
  title: "5180 Militia Hill Rd, Plymouth Meeting",
  description:
    "Real estate photography of 5180 Militia Hill Rd, a ranch-style home with a stone patio and fireplace on a wooded lot in Plymouth Meeting, PA, listed by Wendie Steffens and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-06",
      source: { system: "hdphotohub", siteId: 747377 },
    },
  ],

  address: "5180 Militia Hill Rd, Plymouth Meeting, PA",
  locality: "Plymouth Meeting, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 5180 Militia Hill Rd in October 2022.",
    "The photos show a home set among mature trees, a stone patio and lawn, a living room with a fireplace and dark floors, and bright white bathrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home among mature trees"),
    image("main", "02-photo-02.jpg", "Front of the home with landscaping"),
    image("main", "03-photo-03.jpg", "Stone patio overlooking the lawn"),
    image("main", "04-photo-04.jpg", "Living room with a fireplace and dark wood floors"),
    image("main", "05-photo-05.jpg", "White bathroom with a vanity and shower"),
    image("main", "06-photo-06.jpg", "Room with dark floors and a ceiling fan"),
    image("main", "07-photo-07.jpg", "Bathroom with a double vanity"),
    image("main", "08-photo-08.jpg", "Attic room with a sloped ceiling"),
  ],
};
