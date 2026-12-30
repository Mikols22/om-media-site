import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4-runnemede-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4-runnemede-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4-runnemede-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4-runnemede-new-hope",
  title: "4 Runnemede, New Hope",
  description:
    "Real estate photography of 4 Runnemede, a contemporary townhome with a spiral staircase and a stone patio in New Hope, PA, listed by Stefan Dahlmark and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2022",
      date: "2022-01-04",
      source: { system: "hdphotohub", siteId: 446763 },
    },
  ],

  address: "4 Runnemede, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4 Runnemede for Stefan Dahlmark in January 2022. The listing shows a wood-clad townhome with a private stone patio, a modern kitchen with a waterfall-style island and a sculptural spiral staircase.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Wood-clad townhome entrance with a garden and steps"),
    image("main", "02-photo-02.jpg", "Stone patio with an umbrella, fire pit and trees"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace, a round rug and a red front door"),
    image("main", "04-photo-04.jpg", "Kitchen with a grey island, pendant lights and stainless appliances"),
    image("main", "05-photo-05.jpg", "Long kitchen and dining area with white stools and pendants"),
    image("main", "06-photo-06.jpg", "Bathroom with a rustic wood vanity and a round wood mirror"),
    image("main", "07-photo-07.jpg", "Bedroom with a navy accent wall and windows onto the trees"),
    image("main", "08-photo-08.jpg", "Spiral staircase with white railings seen from above"),
  ],
};
