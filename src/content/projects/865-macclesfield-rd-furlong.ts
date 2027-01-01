import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/865-macclesfield-rd-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/865-macclesfield-rd-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/865-macclesfield-rd-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "865-macclesfield-rd-furlong",
  title: "865 Macclesfield Rd, Furlong",
  description:
    "Real estate photography of 865 Macclesfield Rd, a home with a long lap pool, landscaped gardens and wide lawns in Furlong, PA, listed by Beth Danese.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-07",
      source: { system: "hdphotohub", siteId: 284118 },
    },
  ],

  address: "865 Macclesfield Rd, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 865 Macclesfield Rd in Furlong in June 2021.",
    "A wood-trimmed kitchen with double wall ovens, a rectangular lap pool framed by gardens and a freshly striped lawn at sunset stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry hall with hardwood floors and a runner leading to the front door"),
    image("main", "02-photo-02.jpg", "Kitchen with wood cabinets, double wall ovens and a stainless refrigerator"),
    image("main", "03-photo-03.jpg", "Bathroom with a double vanity and wood cabinets"),
    image("main", "04-photo-04.jpg", "Breakfast area with a wood table beside glass doors"),
    image("main", "05-photo-05.jpg", "Long rectangular lap pool surrounded by lawn and trees"),
    image("main", "06-photo-06.jpg", "Orange roses in bloom beside the pool"),
    image("main", "07-photo-07.jpg", "Red-sided outbuilding among garden plantings"),
    image("main", "08-photo-08.jpg", "Striped green lawn stretching to trees under a sunset sky"),
  ],
};
