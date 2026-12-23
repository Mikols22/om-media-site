import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1838-bowler-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1838-bowler-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1838-bowler-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1838-bowler-st-philadelphia",
  title: "1838 Bowler St, Philadelphia",
  description:
    "Real estate photography of 1838 Bowler St, a stone-front twin with a garage in Philadelphia, PA, listed by Mary Mazza and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-11",
      source: { system: "hdphotohub", siteId: 1354847 },
    },
  ],

  address: "1838 Bowler St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mary Mazza",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1838 Bowler St in March 2024.",
    "The photos show a stone-front home, a living room with a mirrored wall, a dining area, a kitchen with cream cabinets, a bedroom with a sleigh bed and a rear garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-front twin on a sunny street"),
    image("main", "02-photo-02.jpg", "Living room with a mirrored wall and wood floors"),
    image("main", "03-photo-03.jpg", "Dining area with a wood table"),
    image("main", "04-photo-04.jpg", "Room with a wood armoire and ceiling fan"),
    image("main", "05-photo-05.jpg", "Kitchen with cream cabinets and a dining table"),
    image("main", "06-photo-06.jpg", "Bedroom with a wood sleigh bed"),
    image("main", "07-photo-07.jpg", "Bathroom with a white vanity"),
    image("main", "08-photo-08.jpg", "Rear of the home with a garage"),
  ],
};
