import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/16-brown-bark-rd-levittown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/16-brown-bark-rd-levittown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/16-brown-bark-rd-levittown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "16-brown-bark-rd-levittown",
  title: "16 Brown Bark Rd, Levittown",
  description:
    "Real estate photography of 16 Brown Bark Rd, a ranch home with a fireplace living room and large fenced yard in Levittown, PA, listed by Madeline Jones.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-14",
      source: { system: "hdphotohub", siteId: 241819 },
    },
  ],

  address: "16 Brown Bark Rd, Levittown, PA",
  locality: "Levittown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Madeline Jones",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 16 Brown Bark Rd in Levittown in April 2021.",
    "A ranch beneath mature trees, a living room with a fireplace, a kitchen with a ladder-back dining set and a broad backyard stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home framed by mature trees"),
    image("main", "02-photo-02.jpg", "Front lawn and ranch home under spring trees"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace and wood coffee table"),
    image("main", "04-photo-04.jpg", "Bathroom with a white vanity and shower"),
    image("main", "05-photo-05.jpg", "Kitchen and dining area with ladder-back chairs"),
    image("main", "06-photo-06.jpg", "Bedroom with grey walls and a wall TV"),
    image("main", "07-photo-07.jpg", "Backyard lawn beside the home"),
    image("main", "08-photo-08.jpg", "Rear view of the ranch and yard"),
  ],
};
