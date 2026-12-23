import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-lafayette-hill-november-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-lafayette-hill-november-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-lafayette-hill-november-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-lafayette-hill-november-2023",
  title: "A Warm Traditional Home with a Home Gym — Lafayette Hill",
  description:
    "Real estate photography of a warm traditional home with a home gym and sunroom in Lafayette Hill, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-02",
      source: { system: "hdphotohub", siteId: 1189892 },
    },
  ],

  locality: "Lafayette Hill, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Lafayette Hill home in November 2023.",
    "The photos show a checkerboard-floored entry, a kitchen with wood cabinets and a professional range, comfortable bedrooms, a home gym, a sunroom and the home set among fall trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry with a checkerboard floor and round mirror"),
    image("main", "02-photo-02.jpg", "Bedroom with a ceiling fan and wood floors"),
    image("main", "03-photo-03.jpg", "Kitchen with a navy island and stools"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and a stainless range hood"),
    image("main", "05-photo-05.jpg", "Bedroom with a carved wood bed"),
    image("main", "06-photo-06.jpg", "Home gym with a treadmill and bike"),
    image("main", "07-photo-07.jpg", "Sunroom with seating and a ceiling fan"),
    image("main", "08-photo-08.jpg", "Home and driveway among fall trees"),
  ],
};
