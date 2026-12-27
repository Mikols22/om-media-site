import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5237-bailey-ct-e-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5237-bailey-ct-e-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5237-bailey-ct-e-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5237-bailey-ct-e-doylestown",
  title: "5237 Bailey Ct E, Doylestown",
  description:
    "Real estate photography of 5237 Bailey Ct E, a white colonial with a cherry kitchen and curved staircase on an autumn lot in Doylestown, PA, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-02",
      source: { system: "hdphotohub", siteId: 783356 },
    },
  ],

  address: "5237 Bailey Ct E, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 5237 Bailey Ct E in November 2022.",
    "The photos show a white colonial on a manicured lawn, a cherry kitchen with an island, a curved staircase and aerial views of the neighborhood in fall colour.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the neighborhood in autumn colour"),
    image("main", "02-photo-02.jpg", "White colonial with a long driveway and lawn"),
    image("main", "03-photo-03.jpg", "Front of the colonial on a sunny lawn"),
    image("main", "04-photo-04.jpg", "Kitchen with cherry cabinets and a center island"),
    image("main", "05-photo-05.jpg", "Bright room with white walls and a closet"),
    image("main", "06-photo-06.jpg", "Curved staircase with a wood railing"),
    image("main", "07-photo-07.jpg", "Garage with storage and epoxy floor"),
    image("main", "08-photo-08.jpg", "High aerial view of the community and rolling hills"),
  ],
};
