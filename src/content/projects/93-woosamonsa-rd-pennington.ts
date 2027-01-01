import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/93-woosamonsa-rd-pennington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/93-woosamonsa-rd-pennington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/93-woosamonsa-rd-pennington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "93-woosamonsa-rd-pennington",
  title: "93 Woosamonsa Rd, Pennington",
  description:
    "Real estate photography of 93 Woosamonsa Rd, a ranch-style home on wooded acreage with a pond and a screened porch in Pennington, NJ, listed by Dave Marcolla.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-17",
      source: { system: "hdphotohub", siteId: 283312 },
    },
  ],

  address: "93 Woosamonsa Rd, Pennington, NJ",
  locality: "Pennington, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 93 Woosamonsa Rd in Pennington in June 2021.",
    "A twilight aerial, a private pond, a white kitchen and a screened porch overlooking the trees stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Twilight aerial of the lit home at the end of a long driveway under a pink sky"),
    image("main", "02-photo-02.jpg", "Overhead aerial of a pond surrounded by trees"),
    image("main", "03-photo-03.jpg", "White kitchen with a long counter, stainless appliances and hardwood floors"),
    image("main", "04-photo-04.jpg", "Living room with a grey sofa, wall-mounted TV and glass doors to the yard"),
    image("main", "05-photo-05.jpg", "Sitting room with light sofas and a window onto greenery"),
    image("main", "06-photo-06.jpg", "Front of the ranch-style home with a paver walkway and landscaped beds"),
    image("main", "07-photo-07.jpg", "Side view of the home across a green lawn framed by trees"),
    image("main", "08-photo-08.jpg", "Screened porch with a ceiling fan overlooking the wooded yard"),
  ],
};
