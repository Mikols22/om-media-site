import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/367-birdsong-way-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/367-birdsong-way-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/367-birdsong-way-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "367-birdsong-way-doylestown",
  title: "367 Birdsong Way, Doylestown",
  description:
    "Real estate photography of 367 Birdsong Way, a classic colonial with a stone patio and warm wood millwork in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-18",
      source: { system: "hdphotohub", siteId: 425616 },
    },
  ],

  address: "367 Birdsong Way, Doylestown, PA",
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
    "OM Media photographed 367 Birdsong Way for Clinton Polchan in November 2021. The listing shows a colonial with a covered entry, rich wood doors and built-in shelving, a walk-in closet and a stone patio beside a tall chimney.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a covered front entry"),
    image("main", "02-photo-02.jpg", "Side driveway and fence beside the home"),
    image("main", "03-photo-03.jpg", "Walk-in closet opening to the primary bath"),
    image("main", "04-photo-04.jpg", "Library with built-in wood shelving and French doors"),
    image("main", "05-photo-05.jpg", "Lower level with a staircase and wood trim"),
    image("main", "06-photo-06.jpg", "Upstairs landing with a wood railing and chandelier"),
    image("main", "07-photo-07.jpg", "Stone patio with outdoor dining beside the chimney"),
    image("main", "08-photo-08.jpg", "Rear of the colonial with landscaping"),
  ],
};
