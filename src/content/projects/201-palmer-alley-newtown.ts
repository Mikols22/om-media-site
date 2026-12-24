import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/201-palmer-alley-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/201-palmer-alley-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/201-palmer-alley-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "201-palmer-alley-newtown",
  title: "201 Palmer Alley, Newtown",
  description:
    "Real estate photography of 201 Palmer Alley, a brick townhome with a modern fireplace and a private courtyard in Newtown, PA, listed by Dave Marcolla and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-29",
      source: { system: "hdphotohub", siteId: 1099841 },
    },
  ],

  address: "201 Palmer Alley, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 201 Palmer Alley in August 2023.",
    "The photos show a brick townhome with a chimney, an entry with a sunburst mirror, an open kitchen and living room, a cream kitchen, rooms with linear fireplaces, a bedroom with a four-poster bed and a courtyard patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick townhome with a chimney and white trim"),
    image("main", "02-photo-02.jpg", "Entry with a sunburst mirror and console"),
    image("main", "03-photo-03.jpg", "Open kitchen and living room with pendant lights"),
    image("main", "04-photo-04.jpg", "Cream kitchen cabinets with dark counters"),
    image("main", "05-photo-05.jpg", "Room with a linear fireplace and carpet"),
    image("main", "06-photo-06.jpg", "Bedroom with a four-poster bed"),
    image("main", "07-photo-07.jpg", "Courtyard patio with outdoor seating"),
    image("main", "08-photo-08.jpg", "Sitting area with armchairs and a linear fireplace"),
  ],
};
