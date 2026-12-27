import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1414-s-penn-square-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1414-s-penn-square-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1414-s-penn-square-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1414-s-penn-square-philadelphia",
  title: "1414 S Penn Square, Philadelphia",
  description:
    "Real estate photography of 1414 S Penn Square, a high-rise condominium with floor-to-ceiling windows and views of City Hall in Philadelphia, PA, listed by Katerina Dimitriadis and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-12",
      source: { system: "hdphotohub", siteId: 830226 },
    },
    {
      id: "s215047",
      label: "February 2021",
      date: "2021-02-25",
      source: { system: "hdphotohub", siteId: 215047 },
    },
  ],

  address: "1414 S Penn Square, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katerina Dimitriadis",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1414 S Penn Square in January 2023, with earlier photos from February 2021.",
    "The photos show close-up views of City Hall's clock tower through floor-to-ceiling glass, marble baths, hardwood floors and a living room with a deep blue accent wall.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry with a marble-patterned floor and a wall of built-in shelves"),
    image("main", "02-photo-02.jpg", "Living room with a deep blue accent wall and built-ins"),
    image("main", "03-photo-03.jpg", "Living room with patterned sofas and city views"),
    image("main", "04-photo-04.jpg", "Kitchen with dark cabinets and stainless appliances overlooking the city"),
    image("main", "05-photo-05.jpg", "Bedroom with a wall-mounted TV and city views"),
    image("main", "06-photo-06.jpg", "Marble bathroom with a glass shower and dark wood vanity"),
    image("main", "07-photo-07.jpg", "Bathroom with a deep green accent wall and dark vanity"),
    image("main", "08-photo-08.jpg", "Skyline view toward City Hall"),
    image("s215047", "01-photo-01.jpg", "Aerial view of City Hall's clock tower"),
    image("s215047", "02-photo-02.jpg", "Powder room with a framed mirror and dark vanity"),
    image("s215047", "03-photo-03.jpg", "Bathroom with a glass shower and double vanity"),
    image("s215047", "04-photo-04.jpg", "Empty room with hardwood floors and a corner window"),
    image("s215047", "05-photo-05.jpg", "Floor-to-ceiling windows framing City Hall's tower"),
    image("s215047", "06-photo-06.jpg", "Corner window with a view of City Hall"),
    image("s215047", "07-photo-07.jpg", "Close view of City Hall's clock tower"),
    image("s215047", "08-photo-08.jpg", "Dining table by floor-to-ceiling windows facing City Hall"),
  ],
};
