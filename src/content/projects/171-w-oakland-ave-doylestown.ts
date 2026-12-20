import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/171-w-oakland-ave-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/171-w-oakland-ave-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/171-w-oakland-ave-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "171-w-oakland-ave-doylestown",
  title: "171 W Oakland Ave, Doylestown",
  description:
    "Real estate photography of 171 W Oakland Ave, a charming historic home in Doylestown, PA, listed by Clinton Polchan — photographed in 2022 and again in 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2025",
      date: "2025-12-11",
      source: { system: "hdphotohub", siteId: 2700945 },
    },
    {
      id: "s815446",
      label: "December 2022",
      date: "2022-12-27",
      source: { system: "hdphotohub", siteId: 815446 },
    },
  ],

  address: "171 W Oakland Ave, Doylestown, PA",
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
    "OM Media photographed this Doylestown home twice, in December 2022 and December 2025.",
    "Beamed ceilings, a brick fireplace, a sage kitchen and a detached carriage-house garage give it classic Doylestown character within walking distance of town.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Historic home at 171 W Oakland Ave"),
    image("main", "02-photo-02.jpg", "Bright living room with white beams and a fireplace"),
    image("main", "03-photo-03.jpg", "View from the kitchen into the sunroom"),
    image("main", "04-photo-04.jpg", "Backyard and garden in early spring"),
    image("main", "05-photo-05.jpg", "Bedroom with a woven pendant light"),
    image("main", "06-photo-06.jpg", "Bright room with a built-in desk"),
    image("main", "07-photo-07.jpg", "Sunroom with wood built-ins"),
    image("main", "08-photo-08.jpg", "Detached carriage-house garage"),
    image("s815446", "01-photo-01.jpg", "Front of the home on its corner lot"),
    image("s815446", "02-photo-02.jpg", "Living room with a patterned rug"),
    image("s815446", "03-photo-03.jpg", "Dining room with a brick fireplace"),
    image("s815446", "04-photo-04.jpg", "Sage green kitchen with a black range"),
    image("s815446", "05-photo-05.jpg", "Kitchen sink beneath a wide window"),
    image("s815446", "06-photo-06.jpg", "Bedroom with a quilted bed"),
    image("s815446", "07-photo-07.jpg", "Back porch with an orange door"),
    image("s815446", "08-photo-08.jpg", "Rear of the home and garage from the alley"),
  ],
};
