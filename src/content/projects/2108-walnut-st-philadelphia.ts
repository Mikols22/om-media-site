import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2108-walnut-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2108-walnut-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2108-walnut-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2108-walnut-st-philadelphia",
  title: "2108 Walnut St, Philadelphia",
  description:
    "Real estate photography of 2108 Walnut St, a renovated townhouse with a roof deck and skyline views in Philadelphia, PA, listed by Valerie Patterson and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-05",
      source: { system: "hdphotohub", siteId: 919724 },
    },
    {
      id: "s766933",
      label: "November 2022",
      date: "2022-11-02",
      source: { system: "hdphotohub", siteId: 766933 },
    },
  ],

  address: "2108 Walnut St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2108 Walnut St in November 2022 and April 2023.",
    "The listing shows a historic Walnut Street facade, a sleek grey kitchen, a roof deck with skyline views, a spa-like bath, an office overlooking the city and a media room with a large screen.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Historic townhouse facade on Walnut Street in Philadelphia"),
    image("main", "02-photo-02.jpg", "Terrace with wood planters and grey siding"),
    image("main", "03-photo-03.jpg", "Grey kitchen with a large island and pendant lights"),
    image("main", "04-photo-04.jpg", "Dining room with a long table and chandelier"),
    image("main", "05-photo-05.jpg", "Roof deck with seating and skyline views"),
    image("main", "06-photo-06.jpg", "Living room with a white sofa and wall-mounted TV"),
    image("main", "07-photo-07.jpg", "Bathroom with a glass shower and window"),
    image("main", "08-photo-08.jpg", "Staircase with black metal railings"),
    image("s766933", "01-photo-01.jpg", "Row of historic facades along Walnut Street"),
    image("s766933", "02-photo-02.jpg", "Kitchen range with a stainless hood and mosaic backsplash"),
    image("s766933", "03-photo-03.jpg", "Bedroom with a wood feature wall and city view"),
    image("s766933", "04-photo-04.jpg", "Built-in wood closet with a blue interior"),
    image("s766933", "05-photo-05.jpg", "Bathroom with a frameless glass shower"),
    image("s766933", "06-photo-06.jpg", "Double vessel sinks on a floating vanity"),
    image("s766933", "07-photo-07.jpg", "Office with a geometric tile floor and city views"),
    image("s766933", "08-photo-08.jpg", "Media room with a large projection screen"),
  ],
};
