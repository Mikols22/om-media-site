import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/727-s-7th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/727-s-7th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/727-s-7th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "727-s-7th-st-philadelphia",
  title: "727 S 7th St, Philadelphia",
  description:
    "Real estate photography of 727 S 7th St, a brick Bella Vista building with carved woodwork, bright bay-window rooms and skyline views in Philadelphia, PA, listed by Jason Kravitz and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-06",
      source: { system: "hdphotohub", siteId: 1037718 },
    },
    {
      id: "s976302",
      label: "May 2023",
      date: "2023-05-05",
      source: { system: "hdphotohub", siteId: 976302 },
    },
  ],

  address: "727 S 7th St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in May and July 2023.",
    "The photos show a classic brick corner building, ornate carved wood columns, a bay-window dining nook, a modern white kitchen, bedrooms with blue accents and a rooftop view of the Center City skyline.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick façade with a dark green front door"),
    image("main", "02-photo-02.jpg", "Living area with carved wood archway and dining table"),
    image("main", "03-photo-03.jpg", "Close-up of an ornate carved wood column capital"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets, dark counters and window"),
    image("main", "05-photo-05.jpg", "Kitchen sink with teal vase and dark counter"),
    image("main", "06-photo-06.jpg", "Bedroom with wood dresser and framed art"),
    image("main", "07-photo-07.jpg", "Bathroom with walk-in shower and white tile"),
    image("main", "08-photo-08.jpg", "Utility room with stacked washer and dryer"),
    image("s976302", "01-photo-01.jpg", "Brick corner building on a tree-lined street"),
    image("s976302", "02-photo-02.jpg", "Bay-window dining nook with round table and red shades"),
    image("s976302", "03-photo-03.jpg", "Open kitchen and living area with island"),
    image("s976302", "04-photo-04.jpg", "Living room with blue armchair and patterned pillows"),
    image("s976302", "05-photo-05.jpg", "White kitchen with long island and pendant lights"),
    image("s976302", "06-photo-06.jpg", "Bedroom with chandelier, navy bedding and bay windows"),
    image("s976302", "07-photo-07.jpg", "Bathroom with white vanity and glass shower"),
    image("s976302", "08-photo-08.jpg", "Rooftop view of the Philadelphia skyline"),
  ],
};
