import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3203-sterling-rd-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3203-sterling-rd-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3203-sterling-rd-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3203-sterling-rd-yardley",
  title: "3203 Sterling Rd, Yardley",
  description:
    "Real estate photography of 3203 Sterling Rd, a townhome with a garage, bright bedrooms and a green common lawn in Yardley, PA, listed by Martin Millner.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-07",
      source: { system: "hdphotohub", siteId: 287186 },
    },
  ],

  address: "3203 Sterling Rd, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3203 Sterling Rd in Yardley in June 2021.",
    "A landscaped front walk, a bedroom with a wood dresser, a convenient laundry room and a rear lawn with mature trees stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome with a garage and landscaped front walk"),
    image("main", "02-photo-02.jpg", "Front entry with cream siding and shrubs"),
    image("main", "03-photo-03.jpg", "Bedroom with a wood dresser and vanity mirror"),
    image("main", "04-photo-04.jpg", "Upstairs landing with a lantern light and white railings"),
    image("main", "05-photo-05.jpg", "Laundry room with a white washer and dryer"),
    image("main", "06-photo-06.jpg", "Eat-in kitchen with a table and view to the living room"),
    image("main", "07-photo-07.jpg", "Rear of the townhome row with patios"),
    image("main", "08-photo-08.jpg", "Green common lawn with mature trees behind the townhomes"),
  ],
};
