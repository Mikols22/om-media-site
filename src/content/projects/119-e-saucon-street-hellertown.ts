import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/119-e-saucon-street-hellertown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/119-e-saucon-street-hellertown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/119-e-saucon-street-hellertown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "119-e-saucon-street-hellertown",
  title: "119 E Saucon Street, Hellertown",
  description:
    "Real estate photography of 119 E Saucon Street, a brick home with a white picket fence, exposed brick details and a covered porch in Hellertown, PA, listed by Beth Danese. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-24",
      source: { system: "hdphotohub", siteId: 230035 },
    },
  ],

  address: "119 E Saucon Street, Hellertown, PA",
  locality: "Hellertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 119 E Saucon Street for Beth Danese in March 2021.",
    "The photos show a cherry-cabinet kitchen, a bath with a clawfoot tub, an exposed brick wall and a furnished covered porch.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick home with a white picket fence on a tree-lined street"),
    image("main", "02-photo-02.jpg", "Teal-painted staircase and hallway with hardwood floors"),
    image("main", "03-photo-03.jpg", "Living room with leather seating, pendant lights and hardwood floors"),
    image("main", "04-photo-04.jpg", "Kitchen with cherry cabinets, granite counters and a farmhouse sink"),
    image("main", "05-photo-05.jpg", "Bathroom with a clawfoot tub, glass shower and radiator"),
    image("main", "06-photo-06.jpg", "Bedroom with a dark headboard and soft grey walls"),
    image("main", "07-photo-07.jpg", "Turned wood balusters in front of an exposed brick wall"),
    image("main", "08-photo-08.jpg", "Covered porch with a ceiling fan and wicker seating"),
  ],
};
