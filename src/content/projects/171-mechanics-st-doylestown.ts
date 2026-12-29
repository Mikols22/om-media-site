import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/171-mechanics-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/171-mechanics-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/171-mechanics-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "171-mechanics-st-doylestown",
  title: "171 Mechanics St, Doylestown",
  description:
    "Real estate photography of 171 Mechanics St, a charming gambrel-roofed home with a covered front porch, open-shelf kitchen and garden patio in Doylestown, PA, listed by Lisa Povlow. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-22",
      source: { system: "hdphotohub", siteId: 544950 },
    },
  ],

  address: "171 Mechanics St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 171 Mechanics St in April 2022.",
    "The photos show a white kitchen with open shelving and a butcher-block island, a bright bathroom, and a welcoming porch and stone patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White gambrel-roofed home with a covered front porch among spring trees"),
    image("main", "02-photo-02.jpg", "White kitchen with open shelving, a wood island and stainless range"),
    image("main", "03-photo-03.jpg", "Bathroom with a glass shower and wood vanity"),
    image("main", "04-photo-04.jpg", "Wood front door open to the porch"),
    image("main", "05-photo-05.jpg", "Basement with exposed wood beams and a column"),
    image("main", "06-photo-06.jpg", "Hallway with wood floors and soft blue walls"),
    image("main", "07-photo-07.jpg", "Stone patio and garden beside a purple-painted siding wall"),
    image("main", "08-photo-08.jpg", "Covered front porch with seating and wood floor"),
  ],
};
