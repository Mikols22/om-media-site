import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/14-providence-ave-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/14-providence-ave-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/14-providence-ave-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "14-providence-ave-doylestown",
  title: "14 Providence Ave, Doylestown",
  description:
    "Real estate photography of 14 Providence Ave, a brick townhome with a warm wood-trimmed interior in Doylestown, PA, listed by Caitlin Deppeler and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2025",
      date: "2025-06-03",
      source: { system: "hdphotohub", siteId: 2271299 },
    },
  ],

  address: "14 Providence Ave, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caitlin Deppeler",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 14 Providence Ave in Doylestown in June 2025.",
    "The photos show a brick-and-siding façade, a dining room with wood trim and a pendant lamp, a galley kitchen, two baths and a bedroom with a quilted bed.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick townhome row with blue shutters and rounded shrubs"),
    image("main", "02-photo-02.jpg", "Dining room with a wood table, pendant lamp and stairs beyond"),
    image("main", "03-photo-03.jpg", "Galley kitchen with cream cabinets and a brick-look backsplash"),
    image("main", "04-photo-04.jpg", "Bathroom with a wood vanity, glass shower door and mirror"),
    image("main", "05-photo-05.jpg", "Bathroom with a patterned shower curtain and wood cabinets"),
    image("main", "06-photo-06.jpg", "Bedroom with a navy quilted bed and wood dresser"),
    image("main", "07-photo-07.jpg", "Backyard with a mature tree and patio behind the home"),
    image("main", "08-photo-08.jpg", "Side entrance with a white door and brick wall"),
  ],
};
