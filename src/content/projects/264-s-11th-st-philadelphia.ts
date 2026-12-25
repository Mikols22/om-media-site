import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/264-s-11th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/264-s-11th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/264-s-11th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "264-s-11th-st-philadelphia",
  title: "264 S 11th St, Philadelphia",
  description:
    "Real estate photography of 264 S 11th St, a contemporary townhome with glass-block windows, an open kitchen and a roof deck with skyline views in Philadelphia, PA, listed by Franz Rabauer and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-07",
      source: { system: "hdphotohub", siteId: 1034380 },
    },
  ],

  address: "264 S 11th St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Franz Rabauer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in July 2023.",
    "The photos show a modern façade with garage, a sunlit office, an open dining area beside the stairs, a kitchen with lit glass cabinets and a rooftop with views of Center City towers.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Modern townhome façade with garage door"),
    image("main", "02-photo-02.jpg", "Home office with a photo wall and large windows"),
    image("main", "03-photo-03.jpg", "Open staircase beside a long dining table"),
    image("main", "04-photo-04.jpg", "Kitchen with lit glass-front cabinets and dark counters"),
    image("main", "05-photo-05.jpg", "Living room with glass-block window wall"),
    image("main", "06-photo-06.jpg", "Bathroom with glass shower and wood vanity"),
    image("main", "07-photo-07.jpg", "Bathroom vanity with tall mirror"),
    image("main", "08-photo-08.jpg", "Roof deck view across rooftops to city towers"),
  ],
};
