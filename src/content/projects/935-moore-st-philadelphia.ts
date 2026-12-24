import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/935-moore-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/935-moore-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/935-moore-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "935-moore-st-philadelphia",
  title: "935 Moore St, Philadelphia",
  description:
    "Real estate photography of 935 Moore St, a renovated brick rowhome with an exposed-brick living room and a farmhouse sink in Philadelphia, PA, listed by Melanie Stecura and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-01",
      source: { system: "hdphotohub", siteId: 1073456 },
    },
  ],

  address: "935 Moore St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melanie Stecura",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 935 Moore St in August 2023.",
    "The photos show a brick rowhome with a blue front door, a living room with an exposed-brick wall and grey wainscot, a dining area, a kitchen with a farmhouse sink, a wrought-iron staircase and bright baths and bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhome with a blue front door"),
    image("main", "02-photo-02.jpg", "Living room with an exposed-brick wall and grey wainscoting"),
    image("main", "03-photo-03.jpg", "Dining area with a wood table and pendant light"),
    image("main", "04-photo-04.jpg", "Kitchen with a farmhouse sink and window"),
    image("main", "05-photo-05.jpg", "Staircase with wrought-iron railings"),
    image("main", "06-photo-06.jpg", "Bathroom with grey tile and a tub"),
    image("main", "07-photo-07.jpg", "Bedroom with white closet doors and dark floors"),
    image("main", "08-photo-08.jpg", "Bathroom vanity with a mirror"),
  ],
};
