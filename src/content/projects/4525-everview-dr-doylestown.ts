import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4525-everview-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4525-everview-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4525-everview-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4525-everview-dr-doylestown",
  title: "4525 Everview Dr, Doylestown",
  description:
    "Real estate photography of 4525 Everview Dr, a colonial with a three-car garage and sunroom in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-21",
      source: { system: "hdphotohub", siteId: 861238 },
    },
  ],

  address: "4525 Everview Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4525 Everview Dr in February 2023.",
    "The listing shows a colonial on a broad lawn, a three-car garage, a two-storey family room with a stone fireplace, a sunroom with dining and lounge areas and a twilight exterior.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home on a broad lawn in Doylestown"),
    image("main", "02-photo-02.jpg", "Colonial seen across the front yard"),
    image("main", "03-photo-03.jpg", "Three-car garage on the side of the home"),
    image("main", "04-photo-04.jpg", "Two-storey family room with a stone fireplace"),
    image("main", "05-photo-05.jpg", "Sunroom with a dining table and lounge seating"),
    image("main", "06-photo-06.jpg", "Bathroom with green walls and a wood vanity"),
    image("main", "07-photo-07.jpg", "Rear of the home with the sunroom"),
    image("main", "08-photo-08.jpg", "Colonial lit up at twilight"),
  ],
};
