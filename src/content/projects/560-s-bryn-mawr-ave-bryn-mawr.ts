import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/560-s-bryn-mawr-ave-bryn-mawr";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/560-s-bryn-mawr-ave-bryn-mawr/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/560-s-bryn-mawr-ave-bryn-mawr.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "560-s-bryn-mawr-ave-bryn-mawr",
  title: "560 S Bryn Mawr Ave, Bryn Mawr",
  description:
    "Real estate photography of 560 S Bryn Mawr Ave, a stone manor with a cobblestone courtyard and beamed great room in Bryn Mawr, PA, listed by Melanie Stecura and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-06",
      source: { system: "hdphotohub", siteId: 1297572 },
    },
    {
      id: "s1271083",
      label: "January 2024",
      date: "2024-01-30",
      source: { system: "hdphotohub", siteId: 1271083 },
    },
  ],

  address: "560 S Bryn Mawr Ave, Bryn Mawr, PA",
  locality: "Bryn Mawr, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melanie Stecura",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 560 S Bryn Mawr Ave in January and February 2024.",
    "The photos show a stone manor at sunset, an arched stone gateway and cobblestone courtyard, rich wood paneling, a great room with a carved timber ceiling and stone fireplace, and elegant bedrooms and baths.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone manor across a lawn at sunset"),
    image("main", "02-photo-02.jpg", "Stone manor with gardens and pathway lights"),
    image("main", "03-photo-03.jpg", "Arched stone gateway with a brick drive"),
    image("main", "04-photo-04.jpg", "Cobblestone courtyard at dusk"),
    image("main", "05-photo-05.jpg", "Grounds and trees at sunset"),
    image("s1271083", "01-photo-01.jpg", "Entry with wood doors and an antique sideboard"),
    image("s1271083", "02-photo-02.jpg", "Hallway with wood wainscoting"),
    image("s1271083", "03-photo-03.jpg", "Great room with a timber ceiling and stone fireplace"),
    image("s1271083", "04-photo-04.jpg", "Great room with a carved timber ceiling and seating"),
    image("s1271083", "05-photo-05.jpg", "Room with a wood ceiling and steps up to a doorway"),
    image("s1271083", "06-photo-06.jpg", "Powder room with patterned wallpaper and pedestal sink"),
    image("s1271083", "07-photo-07.jpg", "Bedroom with dark walls and a window seat"),
    image("s1271083", "08-photo-08.jpg", "Family room with a wood ceiling and an American flag"),
  ],
};
